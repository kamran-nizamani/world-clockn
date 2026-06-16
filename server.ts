import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize server-side Gemini client securely
  const geminiApiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;

  if (geminiApiKey) {
    ai = new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // Secure server route to consult Gemini for timezone alignment and jet lag advice
  app.post("/api/gemini/travel-guide", async (req: any, res: any) => {
    try {
      const { prompt, contextCities } = req.body;
      
      if (!prompt) {
        return res.status(400).json({ error: "Missing prompt parameter." });
      }

      if (!ai) {
        return res.status(503).json({ 
          error: "Gemini client not initialized.",
          content: "⚠️ **Gemini Service Unavailable**: Place check your **Secrets > GEMINI_API_KEY** in the AI Studio panel. The server-side AI client is missing credentials." 
        });
      }

      // Append tracked context cities for improved contextual synthesis
      const contextualSystemInstruction = `You are Aetheria, an elite global time coordinator, master flight duration planner, and jet lag mitigation consultant. 
Your tone is intelligent, deeply helpful, clear, and reassuring.
The user is currently tracking the following global time zones: ${contextCities?.join(", ") || "various international cities"}.
Structure your advice using elegant markdown headers (###), lists, bolding and bullet points. Mention specific times, sunrise/sunset solar changes, sleeping durations, local business siesta patterns, daylight/wake states and light exposure where relevant. Give high-precision chronological recommendations.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: contextualSystemInstruction,
          temperature: 0.75,
        }
      });

      const text = response.text || "No response received from Gemini.";
      res.json({ content: text });
    } catch (error: any) {
      console.error("Gemini proxy processing failure:", error);
      res.status(500).json({ 
        error: error.message || "Internal server error.",
        content: `⚠️ **Coordinate Synchronization Interrupted:** We received an error from the core Gemini service: "${error.message}". Please verify API secret keys or try again.`
      });
    }
  });

  // Health probe route
  app.get("/api/health", (req, res) => {
    res.json({ status: "alive", timestamp: new Date().toISOString() });
  });

  // Integrate Vite middleware in development to support React SPA routing dynamically
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite live bridge...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production from compiled destination
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aetheria Chronos Server running at: http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to bootstrap fullstack server node:", err);
});
