import React, { useRef, useState, useEffect } from "react";
import Tesseract from "tesseract.js";

const DocumentScanner = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [image, setImage] = useState(null);
  const [ocrText, setOcrText] = useState("");
  const [status, setStatus] = useState("IDLE");
  const [errors, setErrors] = useState([]);
  const [docType, setDocType] = useState("");

  /* ================= CAMERA ================= */
  useEffect(() => {
    if (!cameraOn) return;

    const startCamera = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      if (videoRef.current) videoRef.current.srcObject = stream;
    };

    startCamera();
  }, [cameraOn]);

  const captureDocument = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.filter = "grayscale(100%) contrast(130%) brightness(110%)";
    ctx.drawImage(video, 0, 0);

    setImage(canvas.toDataURL("image/png"));
    resetState();

    video.srcObject.getTracks().forEach(t => t.stop());
    setCameraOn(false);
  };

  /* ================= FILE UPLOAD ================= */
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      resetState();
    };
    reader.readAsDataURL(file);
  };

  /* ================= OCR ================= */
  const verifyDocument = async () => {
    setStatus("SCANNING");
    setErrors([]);
    setOcrText("");

    const result = await Tesseract.recognize(image, "eng");
    const text = result.data.text;

    setOcrText(text);
    smartValidate(text);
  };

  /* ================= DOCUMENT TYPE ================= */
  const detectDocumentType = (text) => {
    const t = text.toUpperCase();

    if (/\b\d{4}\s?\d{4}\s?\d{4}\b/.test(t) || t.includes("AADHAAR"))
      return "AADHAAR";

    if (
      t.includes("MARK") ||
      t.includes("PERCENT") ||
      t.includes("GRADE")
    )
      return "MARKSHEET";

    return "UNKNOWN";
  };

  /* ================= SMART VALIDATION ================= */
  const smartValidate = (text) => {
    const type = detectDocumentType(text);
    setDocType(type);

    let result;
    if (type === "AADHAAR") result = validateAadhaar(text);
    else if (type === "MARKSHEET") result = validateMarksheet(text);
    else {
      setStatus("ERROR");
      setErrors(["Unsupported or unknown document type"]);
      return;
    }

    if (result.errors.length === 0) {
      setStatus("VERIFIED");
    } else {
      setStatus("ERROR");
      setErrors(result.errors);
    }
  };

  /* ================= AADHAAR VALIDATION ================= */
  const validateAadhaar = (text) => {
    const errors = [];
    const clean = text.toUpperCase();

    if (!/\b\d{4}\s?\d{4}\s?\d{4}\b/.test(clean))
      errors.push("Aadhaar number not detected");

    if (
      !/\b\d{2}[\/\-]\d{2}[\/\-]\d{4}\b/.test(clean) &&
      !/YEAR OF BIRTH|YOB|\b\d{4}\b/.test(clean)
    )
      errors.push("Date / Year of Birth missing");

    const nameLines = text.split("\n").filter(l =>
      /^[A-Z ]{5,}$/.test(l.trim())
    );

    if (nameLines.length === 0)
      errors.push("Name not confidently detected");

    return { errors };
  };

  /* ================= MARKSHEET VALIDATION ================= */
  const validateMarksheet = (text) => {
    const errors = [];
    const clean = text.toUpperCase();

    // STUDENT NAME
    if (!/NAME|STUDENT/.test(clean))
      errors.push("Student name missing");

    // SUBJECTS
    if (!/SUBJECT|COURSE|PAPER/.test(clean))
      errors.push("Subject list missing");

    // MARKS / PERCENTAGE
    if (!/PERCENT|MARKS|CGPA|GRADE|TOTAL/.test(clean))
      errors.push("Marks / Percentage missing");

    // BOARD NAME
    if (!/BOARD|SECONDARY|HIGHER|UNIVERSITY/.test(clean))
      errors.push("Education board name missing");

    return { errors };
  };

  const resetState = () => {
    setStatus("IDLE");
    setErrors([]);
    setOcrText("");
    setDocType("");
  };

  /* ================= UI ================= */
  return (
    <div style={{ padding: 20, maxWidth: 780 }}>
      <h2>📄 Smart Document Scanner & Verifier</h2>

      {!image && !cameraOn && (
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => setCameraOn(true)}>📷 Use Camera</button>
          <button onClick={() => fileInputRef.current.click()}>
            📂 Upload Document
          </button>
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            hidden
            onChange={handleFileUpload}
          />
        </div>
      )}

      {cameraOn && (
        <>
          <video ref={videoRef} autoPlay playsInline style={{ width: "100%" }} />
          <button onClick={captureDocument}>Scan Document</button>
        </>
      )}

      {image && (
        <>
          <img src={image} alt="doc" style={{ width: "100%", marginTop: 10 }} />
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={verifyDocument}>Verify Document</button>
            <button onClick={() => setImage(null)}>Scan Another</button>
          </div>
        </>
      )}

      {status === "SCANNING" && <p>🔍 Scanning document...</p>}

      {status === "VERIFIED" && (
        <p style={{ color: "green", fontWeight: "bold" }}>
          ✅ {docType} Verified Successfully
        </p>
      )}

      {status === "ERROR" && (
        <div style={{ color: "red" }}>
          <p><b>⚠ Verification Failed ({docType})</b></p>
          <ul>
            {errors.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </div>
      )}

      {ocrText && (
        <pre style={{
          background: "#f4f4f4",
          padding: 10,
          maxHeight: 200,
          overflow: "auto"
        }}>
          {ocrText}
        </pre>
      )}

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
};

export default DocumentScanner;
