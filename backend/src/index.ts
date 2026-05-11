import { Hono } from "hono";
import { cors } from "hono/cors";
import { serveStatic } from "@hono/node-server/serve-static";
import OpenAI from "openai";
import dotenv from "dotenv";
import { enhancePrompt } from "./prompts/enhancePrompt.js";
import fs from "node:fs";
import path from "node:path";
import { serve } from "@hono/node-server";
import sharp from "sharp";
import axios from "axios";

dotenv.config();

const app = new Hono();

// Directories
const PUBLIC_DIR = path.join(process.cwd(), "public");
const IMAGES_DIR = path.join(PUBLIC_DIR, "images");
const ASSETS_DIR = path.join(PUBLIC_DIR, "assets");

[IMAGES_DIR, ASSETS_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Logo path
const LOGO_PATH = path.join(ASSETS_DIR, "logo.svg");

app.use("/*", cors());
app.use("/images/*", serveStatic({ root: "./public" }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/generate-image", async (c) => {
  try {
    const { prompt } = await c.req.json();
    if (!prompt) return c.json({ success: false, message: "Prompt is required" }, 400);

    const enhancedPrompt = enhancePrompt(prompt);

    console.log("--- API CALL START ---");
    console.log("Model: gpt-image-1");

    const result = await openai.images.generate({
      model: "gpt-image-1",
      prompt: enhancedPrompt,
      size: "1536x1024",
      quality: "high",
      n: 1,
    });

    console.log("Response received. Processing with Official Logo...");

    const fileName = `img_${Date.now()}.png`;
    const filePath = path.join(IMAGES_DIR, fileName);

    let baseImageBuffer: Buffer;

    if (result.data?.[0]?.b64_json) {
      baseImageBuffer = Buffer.from(result.data[0].b64_json, "base64");
    } else if (result.data?.[0]?.url) {
      const response = await axios.get(result.data[0].url, { responseType: 'arraybuffer' });
      baseImageBuffer = Buffer.from(response.data);
    } else {
      throw new Error("No image data returned from API");
    }

    // --- SHARP COMPOSITING ---
    // 1. Ensure logo exists
    if (!fs.existsSync(LOGO_PATH)) {
       console.error("Logo file missing! Attempting to use backup string...");
    }

    // 2. Pre-resize the logo (300px wide for clarity)
    const logoBuffer = await sharp(LOGO_PATH)
      .resize({ width: 300 })
      .toBuffer();

    // 3. Overlay official logo at TOP-RIGHT (1196, 40)
    await sharp(baseImageBuffer)
      .composite([
        {
          input: logoBuffer,
          top: 40,
          left: 1196,
        }
      ])
      .toFile(filePath);


    console.log("SUCCESS: Image branded and saved to:", fileName);

    return c.json({
      success: true,
      imageUrl: `http://localhost:3000/images/${fileName}`,
    });
  } catch (error: any) {
    console.error("IMAGE GENERATION ERROR:", error.message);
    return c.json({ success: false, message: error.message }, 500);
  }
});

const port = 3000;
serve({ fetch: app.fetch, port });
console.log(`🚀 Server running at http://localhost:${port}`);
