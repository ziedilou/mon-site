import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateImage(prompt, filename) {
  console.log(`Generating image for: ${prompt}`);
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        }
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        const buffer = Buffer.from(base64EncodeString, 'base64');
        const filepath = path.join(process.cwd(), 'public', filename);
        fs.writeFileSync(filepath, buffer);
        console.log(`Saved ${filename}`);
        break;
      }
    }
  } catch (error) {
    console.error(`Error generating ${filename}:`, error);
  }
}

async function main() {
  const prompts = [
    {
      prompt: "A modern vector illustration in flat UX design style of a patient talking on a smartphone, clean lines, healthcare app context, soft pastel colors, minimal background, professional web design style.",
      filename: "hero-image.png"
    },
    {
      prompt: "A modern vector illustration in flat UX design style of a healthcare worker providing care to a patient, clean lines, medical context, soft pastel colors, minimal background, professional web design style.",
      filename: "integration-image.png"
    },
    {
      prompt: "A modern vector illustration in flat UX design style of a hospital reception desk with a digital tablet, clean lines, healthcare context, soft pastel colors, minimal background, professional web design style.",
      filename: "intake-image.png"
    },
    {
      prompt: "A modern vector illustration in flat UX design style of a patient using a smartphone for healthcare access, clean lines, soft pastel colors, minimal background, professional web design style.",
      filename: "access-image.png"
    }
  ];

  for (const p of prompts) {
    await generateImage(p.prompt, p.filename);
  }
}

main();
