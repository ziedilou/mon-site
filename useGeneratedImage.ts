/// <reference types="vite/client" />
import { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY });

export function useGeneratedImage(prompt: string, cacheKey: string) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cachedImage = localStorage.getItem(cacheKey);
    if (cachedImage) {
      setImageUrl(cachedImage);
      setLoading(false);
      return;
    }

    async function generate() {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [{ text: prompt }],
          },
          config: {
            imageConfig: {
              aspectRatio: "16:9",
            }
          },
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            const url = `data:image/png;base64,${base64EncodeString}`;
            localStorage.setItem(cacheKey, url);
            setImageUrl(url);
            break;
          }
        }
      } catch (error) {
        console.error('Error generating image:', error);
      } finally {
        setLoading(false);
      }
    }

    generate();
  }, [prompt, cacheKey]);

  return { imageUrl, loading };
}
