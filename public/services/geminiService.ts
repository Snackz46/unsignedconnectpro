import { httpsCallable } from './firebase';

export const generateVideo = async (prompt: string, imageBase64: string | null): Promise<string | undefined> => {
    
    try {
        const generateVideoFunction = httpsCallable('generateVideoFromGemini');
        const result = await generateVideoFunction({ prompt, imageBase64 });
        
        const { videoUri } = result.data as { videoUri: string };

        if (!videoUri) {
            throw new Error("Cloud function succeeded but did not return a video URI.");
        }
        
        return videoUri;

    } catch (error) {
        console.error("Error calling generateVideoFromGemini cloud function:", error);
        // Firebase functions errors can be inspected for more details
        const httpsError = error as any;
        const message = httpsError.message || "An error occurred while communicating with the video generation service.";
        const details = httpsError.details ? ` Details: ${JSON.stringify(httpsError.details)}` : '';
        throw new Error(message + details);
    }
};
