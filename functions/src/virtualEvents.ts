import { jwt as muxJwt } from "@mux/mux-node";

/** Ensure Mux env vars are set correctly for the JWT helper */
function ensureMuxJwtEnv() {
  if (!process.env.MUX_SIGNING_KEY && process.env.MUX_SIGNING_KEY_ID) {
    process.env.MUX_SIGNING_KEY = process.env.MUX_SIGNING_KEY_ID; // key id
  }
  if (!process.env.MUX_PRIVATE_KEY && process.env.MUX_SIGNING_KEY_PRIVATE_B64) {
    process.env.MUX_PRIVATE_KEY = Buffer.from(
      process.env.MUX_SIGNING_KEY_PRIVATE_B64,
      "base64"
    ).toString("utf8"); // -> -----BEGIN ... PRIVATE KEY-----
  }
}

/** Create a short-lived playback token for a signed-policy playbackId */
export async function createPlaybackToken(playbackId: string) {
  ensureMuxJwtEnv();
  return await muxJwt.signPlaybackId(playbackId, {
    type: "video",      // or "playback"
    expiration: "1h",   // string or seconds (e.g., 3600)
  });
}
