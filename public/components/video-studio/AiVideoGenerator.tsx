
import React, { useState, useCallback, useEffect } from 'react';
import { generateVideo } from '../../services/geminiService';
import { toBase64 } from '../../utils/fileUtils';
import { UploadIcon } from '../icons/UploadIcon';
import { VideoIcon } from '../icons/VideoIcon';
import { Spinner } from '../Spinner';

const LOADING_MESSAGES = [
  "Warming up the AI director...",
  "Scripting the first scene...",
  "Adjusting the virtual lighting...",
  "Casting digital actors...",
  "Rendering the opening sequence...",
  "Compositing visual effects...",
  "Mixing the audio tracks...",
  "Finalizing the color grade...",
  "This is taking longer than usual, but good art takes time!",
  "Almost there, preparing the final cut...",
];

const AiVideoGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let interval: number | undefined;
    if (isLoading) {
      setLoadingMessage(LOADING_MESSAGES[0]);
      let messageIndex = 0;
      // FIX: Use window.setInterval to avoid type conflicts with Node.js 'Timeout' type.
      interval = window.setInterval(() => {
        messageIndex = (messageIndex + 1) % LOADING_MESSAGES.length;
        setLoadingMessage(LOADING_MESSAGES[messageIndex]);
      }, 7000); 
    }
    return () => {
      if (interval) {
        // FIX: Use window.clearInterval to match window.setInterval.
        window.clearInterval(interval);
      }
    };
  }, [isLoading]);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      try {
        const base64 = await toBase64(file) as string;
        setImageBase64(base64.split(',')[1]); // remove data url prefix
      } catch (err) {
        setError('Failed to process image file.');
        console.error(err);
      }
    }
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) {
      setError('Please enter a prompt to generate a video.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedVideoUrl(null);

    try {
      const videoUri = await generateVideo(prompt, imageBase64);
      if (videoUri) {
         setGeneratedVideoUrl(videoUri);
      } else {
        throw new Error("Video generation failed to return a valid URI.");
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, imageBase64]);

  return (
    <div className="max-w-4xl mx-auto">
      {isLoading && (
        <div className="fixed inset-0 bg-gray-900/90 backdrop-blur-md flex flex-col items-center justify-center z-50">
          <Spinner />
          <p className="text-xl mt-4 font-semibold text-gray-200">{loadingMessage}</p>
          <p className="text-gray-400 mt-2">Please keep this window open. Video generation can take a few minutes.</p>
        </div>
      )}

      <div className="bg-gray-800/50 rounded-2xl p-8 shadow-2xl border border-gray-700/50">
        <h2 className="text-3xl font-bold mb-2 text-white">Create Your Vision</h2>
        <p className="text-gray-400 mb-6">Describe the video you want to create. You can also upload an image for inspiration.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
              Prompt
            </label>
            <textarea
              id="prompt"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A neon hologram of a cat driving a sports car at top speed"
              className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-gray-200 placeholder-gray-500"
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="image-upload" className="block text-sm font-medium text-gray-300 mb-2">
              Inspiration Image (Optional)
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
                <div className="flex text-sm text-gray-400">
                  <label
                    htmlFor="image-upload"
                    className="relative cursor-pointer bg-gray-800 rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-gray-900 focus-within:ring-indigo-500 px-1"
                  >
                    <span>Upload a file</span>
                    <input id="image-upload" name="image-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" disabled={isLoading} />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                {imageFile && <p className="text-sm text-green-400 mt-2">{imageFile.name}</p>}
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading || !prompt}
              className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300"
            >
              {isLoading ? 'Generating...' : 'Generate Video'}
            </button>
          </div>
        </form>

        {error && <p className="mt-4 text-center text-red-400">{error}</p>}
      </div>

      {generatedVideoUrl && (
        <div className="mt-12">
          <h3 className="text-2xl font-bold mb-4 text-center">Your Masterpiece is Ready!</h3>
          <div className="bg-gray-800 rounded-lg overflow-hidden shadow-2xl border border-gray-700">
            <video
              src={generatedVideoUrl}
              controls
              className="w-full aspect-video"
              autoPlay
              loop
              playsInline
            />
          </div>
          <div className="mt-4 text-center">
            <a
              href={generatedVideoUrl}
              download="unsigned-connect-pro-video.mp4"
              className="inline-block py-2 px-6 bg-green-600 hover:bg-green-700 rounded-lg font-medium text-white transition-colors"
            >
              Download Video
            </a>
          </div>
        </div>
      )}

      {!generatedVideoUrl && !isLoading && (
         <div className="mt-12 text-center text-gray-500">
           <VideoIcon className="mx-auto h-16 w-16 mb-4"/>
           <p>Your generated video will appear here.</p>
         </div>
      )}
    </div>
  );
};

export default AiVideoGenerator;
