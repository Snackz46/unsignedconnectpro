
import { z } from 'zod';
import { GoogleGenAI } from '@google/genai';

const hasApiKey = !!process.env.IMAGEN_API_KEY;

function getAI() {
  if (!hasApiKey) return null;
  return new GoogleGenAI({ apiKey: process.env.IMAGEN_API_KEY! });
}

export const generateCoverArt = async (prompt: string) => {
  if (!hasApiKey) {
    console.log("Imagen: Mock mode enabled. Returning static image URL.");
    return {
      status: 'mocked',
      assetUrl: `https://picsum.photos/seed/${Date.now()}/1024/1024`,
    };
  }

  const ai = getAI();
  if (!ai) {
    throw new Error("Imagen AI not properly configured");
  }

  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '1:1',
        },
    });

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;

    return { status: 'success', assetUrl: imageUrl };
  } catch (error) {
    console.error("Error generating cover art with Imagen:", error);
    throw new Error("Failed to generate cover art.");
  }
};
