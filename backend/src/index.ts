import { Hono } from "hono";
import { cors } from "hono/cors";
import { serve } from "@hono/node-server";
import OpenAI from "openai";
import * as dotenv from "dotenv";

dotenv.config();

const app = new Hono();

app.use("*", cors());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Health check
app.get("/", (c) => {
  return c.text("Backend running 🚀");
});

// Generate image API
app.post("/api/generate-image", async (c) => {
  try {
    const body = await c.req.json();
    const prompt = body?.prompt;

    if (!prompt) {
      return c.json({ error: "Prompt is required" }, 400);
    }

    const result = await client.images.generate({
      model: "gpt-image-1",
      prompt: prompt,
      size: "1024x1024",
    });

    // Safe handling (URL + base64 fallback)
    const imageUrl =
      result.data?.[0]?.url ||
      `data:image/png;base64,${result.data?.[0]?.b64_json}`;

    if (!imageUrl) {
      return c.json({ error: "Image generation failed" }, 500);
    }

    return c.json({ imageUrl });
  } catch (error) {
    console.error("ERROR:", error);
    return c.json({ error: "Something went wrong" }, 500);
  }
});

// Start server
serve({
  fetch: app.fetch,
  port: 3000,
});

console.log("🚀 Server running on http://localhost:3000");
