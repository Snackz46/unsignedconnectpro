// This file now initializes and exports the REAL Firebase services using the modular SDK.

import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, onAuthStateChanged, User } from "firebase/auth";
import { getFunctions, httpsCallable as firebaseHttpsCallable, Functions } from "firebase/functions";
import { firebaseConfig } from './firebaseConfig';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const functions: Functions = getFunctions(app, "us-central1");

// You can optionally connect to the emulators for local development
if (window.location.hostname === 'localhost') {
  console.log("Connecting to local Firebase emulators.");
  // Make sure you're running the emulators locally via `firebase emulators:start`
  // import { connectFunctionsEmulator } from "firebase/functions";
  // import { connectAuthEmulator } from "firebase/auth";
  // connectFunctionsEmulator(functions, 'localhost', 5001);
  // connectAuthEmulator(auth, 'http://localhost:9099');
}

let authReadyPromise: Promise<User | null> | null = null;

/**
 * Ensures the user is signed in (anonymously if needed) and makes the user object available.
 * This function memoizes the promise to prevent multiple sign-in attempts.
 */
const ensureAuthReady = (): Promise<User | null> => {
    if (authReadyPromise) {
        return authReadyPromise;
    }
    authReadyPromise = new Promise((resolve, reject) => {
        const unsub = onAuthStateChanged(auth, async (user) => {
            unsub(); // We only need the first state change to determine if we need to sign in.
            if (user) {
                console.log("User is signed in:", user.uid);
                resolve(user);
            } else {
                try {
                    console.log("No user is signed in. Signing in anonymously.");
                    const cred = await signInAnonymously(auth);
                    resolve(cred.user);
                } catch (err) {
                    console.error("Anonymous sign-in failed:", err);
                    reject(err);
                }
            }
        });
    });
    return authReadyPromise;
};

/**
 * Returns a promise that resolves with the authenticated user object.
 * Triggers the sign-in process if it hasn't started yet.
 */
export const getAuthenticatedUser = (): Promise<User | null> => {
    return ensureAuthReady();
};

/**
 * A wrapper for the Firebase `httpsCallable` function.
 * It ensures the user is authenticated before making the call.
 * @param functionName The name of the cloud function to call.
 * @returns An async function that takes data and calls the specified cloud function.
 */
export const httpsCallable = (functionName: string) => {
    const callable = firebaseHttpsCallable(functions, functionName);
    return async (data?: any) => {
        await ensureAuthReady();
        return callable(data);
    };
};
