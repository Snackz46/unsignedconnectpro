
import { z } from 'zod';
import { GoogleGenAI } from '@google/genai';

const hasApiKey = !!process.env.GEMINI_API_KEY;

function getAI() {
  if (!hasApiKey) return null;
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
}

export const generateLyricVisualPrompt = async (lyrics: string) => {
  if (!hasApiKey) {
    console.log("Gemini: Mock mode enabled. Returning static visual prompt.");
    return {
      status: 'mocked',
      prompt: `A surreal, dreamlike animation showing musical notes turning into glowing butterflies, with the lyrics "${lyrics.substring(0, 50)}..." appearing as handwritten text in the clouds.`,
    };
  }

  const ai = getAI();
  if (!ai) {
    throw new Error("Gemini AI not properly configured");
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a short, vivid, and visually descriptive prompt for an AI video generator based on these song lyrics. The prompt should be a single paragraph describing a scene, mood, and style. Lyrics: "${lyrics}"`,
    });
    return { status: 'success', prompt: response.text };
  } catch (error) {
    console.error("Error generating lyric visual prompt with Gemini:", error);
    throw new Error("Failed to generate lyric visual prompt.");
  }
};
