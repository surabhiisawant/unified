import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import path from "path";
import { fileURLToPath } from "url";

// ✅ 1. Fix for directory paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ 2. Force load the .env file from the current folder
dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
app.use(cors()); 
app.use(express.json());

// ✅ 3. Verify Key exists before starting
if (!process.env.GROQ_API_KEY) {
  console.error("❌ ERROR: GROQ_API_KEY is missing in .env file!");
  process.exit(1); 
}

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    console.log("📩 Message received:", message);

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: message }],
      model: "llama-3.1-8b-instant",
    });

    res.json({ reply: completion.choices[0]?.message?.content || "" });
  } catch (err) {
    console.error("❌ Groq Error:", err.message);
    res.status(500).json({ reply: "AI Error: " + err.message });
  }
});

app.listen(5000, () => console.log("🚀 Server spinning on port 5000"));