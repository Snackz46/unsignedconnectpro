"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runGemini = exports.generateVideoFromGemini = void 0;
const https_1 = require("firebase-functions/v2/https");
const genai_1 = require("@google/genai");
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
// FIX: Moved API key check and client initialization inside the function handler.
// This prevents the entire function from crashing on startup if the key is missing,
// which was the root cause of the CORS error. The function can now always start
// and respond to the browser's preflight request.
// FIX: The `firebase-functions` SDK version in use expects a single `request` object for `onCall` handlers instead of `(data, context)`.
// The function signature has been updated to use `request.data` and `request.auth`.
// FIX: Updated function declaration to modern v2 `onCall` syntax to match the SDK version and handler logic.
exports.generateVideoFromGemini = (0, https_1.onCall)(async (request) => {
    const API_KEY = process.env.GEMINI_KEY;
    if (!API_KEY) {
        // Log the error for the developer on the backend.
        console.error("FATAL: Gemini API key is not configured. Add GEMINI_KEY to your .env file in the functions directory.");
        // Return a structured error to the client.
        throw new https_1.HttpsError('failed-precondition', 'The video generation service is not configured correctly. Please contact support.');
    }
    const ai = new genai_1.GoogleGenAI({ apiKey: API_KEY });
    const { prompt, imageBase64 } = request.data;
    if (!prompt) {
        throw new https_1.HttpsError('invalid-argument', 'The function must be called with a "prompt" argument.');
    }
    // Enforce authentication check
    if (!request.auth) {
        throw new https_1.HttpsError('unauthenticated', 'You must be logged in to call this function.');
    }
    let videoGenerationRequest = {
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
            numberOfVideos: 1,
        }
    };
    if (imageBase64) {
        videoGenerationRequest.image = {
            imageBytes: imageBase64,
            mimeType: 'image/png', // Assuming PNG for simplicity
        };
    }
    try {
        let operation = await ai.models.generateVideos(videoGenerationRequest);
        while (!operation.done) {
            await delay(10000); // Poll every 10 seconds
            operation = await ai.operations.getVideosOperation({ operation: operation });
        }
        if (operation.error) {
            // FIX: Safely access the error message which may be of an unknown type.
            throw new Error(operation.error?.message || "Video generation failed in operation.");
        }
        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (!downloadLink) {
            throw new Error("Video generation succeeded but no download link was found.");
        }
        // IMPORTANT: The Gemini VEO API returns a temporary URI that requires the API key for access.
        // By appending the key here on the backend, we prevent the key from ever being in the client-side source code.
        const finalUrl = `${downloadLink}&key=${API_KEY}`;
        return { videoUri: finalUrl };
    }
    catch (e) {
        console.error("Error generating video with Gemini:", e);
        if (e instanceof Error) {
            throw new https_1.HttpsError('internal', e.message, e.stack);
        }
        throw new https_1.HttpsError('internal', 'An unknown error occurred during video generation.');
    }
});
exports.runGemini = (0, https_1.onCall)(async (request) => {
    const API_KEY = process.env.GEMINI_KEY;
    if (!API_KEY) {
        console.error("FATAL: Gemini API key is not configured. Add GEMINI_KEY to your .env file in the functions directory.");
        throw new https_1.HttpsError('failed-precondition', 'The AI service is not configured correctly. Please contact support.');
    }
    const ai = new genai_1.GoogleGenAI({ apiKey: API_KEY });
    if (!request.auth) {
        throw new https_1.HttpsError('unauthenticated', 'You must be logged in to call this function.');
    }
    const { text } = request.data;
    if (!text || typeof text !== 'string') {
        throw new https_1.HttpsError('invalid-argument', 'The function must be called with a "text" string argument.');
    }
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: text,
        });
        return { result: response.text };
    }
    catch (e) {
        console.error("Error calling Gemini:", e);
        if (e instanceof Error) {
            throw new https_1.HttpsError('internal', e.message, e.stack);
        }
        throw new https_1.HttpsError('internal', 'An unknown error occurred while communicating with the AI service.');
    }
});
//# sourceMappingURL=gemini.js.map