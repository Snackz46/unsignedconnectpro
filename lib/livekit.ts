
// This is a stub for LiveKit server SDK. 
// In a real app you'd use `import { AccessToken } from 'livekit-server-sdk';`
// For this MVP, we avoid the dependency.

const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET;

export const isLiveKitEnabled = !!LIVEKIT_API_KEY && !!LIVEKIT_API_SECRET;

export const getLiveKitToken = (roomName: string, participantName: string): string => {
  if (!isLiveKitEnabled) {
    console.log("LiveKit: Mock mode. Returning fake token.");
    return `fake_token_for_${roomName}_as_${participantName}`;
  }

  // Real implementation using LiveKit SDK:
  // const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
  //   identity: participantName,
  // });
  // at.addGrant({ roomJoin: true, room: roomName });
  // return at.toJwt();
  
  // Placeholder for real token generation logic
  console.log("LiveKit: Generating real token (stubbed).");
  return `real_jwt_token_placeholder_for_${participantName}`;
};
