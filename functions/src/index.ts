// This is the main entry point for deploying Firebase Cloud Functions.
// It imports and exports the functions from other files to keep the codebase organized.

import * as admin from "firebase-admin";
admin.initializeApp();

import * as virtualEvents from './virtualEvents';
import * as gemini from './gemini';

// Export all functions from the virtualEvents module
// FIX: Removed exports for `createTippingIntent` and `endEventAndPublishVOD` as they are not implemented in virtualEvents.ts.
export const {
    createEvent,
    getEventToken
} = virtualEvents;


// Export all functions from the gemini module
export const {
    generateVideoFromGemini,
    runGemini,
} = gemini;
