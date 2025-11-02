"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPlaybackToken = createPlaybackToken;
const mux_node_1 = require("@mux/mux-node");
/** Ensure Mux env vars are set correctly for the JWT helper */
function ensureMuxJwtEnv() {
    if (!process.env.MUX_SIGNING_KEY && process.env.MUX_SIGNING_KEY_ID) {
        process.env.MUX_SIGNING_KEY = process.env.MUX_SIGNING_KEY_ID; // key id
    }
    if (!process.env.MUX_PRIVATE_KEY && process.env.MUX_SIGNING_KEY_PRIVATE_B64) {
        process.env.MUX_PRIVATE_KEY = Buffer.from(process.env.MUX_SIGNING_KEY_PRIVATE_B64, "base64").toString("utf8"); // -> -----BEGIN ... PRIVATE KEY-----
    }
}
/** Create a short-lived playback token for a signed-policy playbackId */
async function createPlaybackToken(playbackId) {
    ensureMuxJwtEnv();
    return await mux_node_1.jwt.signPlaybackId(playbackId, {
        type: "video", // or "playback"
        expiration: "1h", // string or seconds (e.g., 3600)
    });
}
//# sourceMappingURL=virtualEvents.js.map