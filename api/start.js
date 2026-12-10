// Issues a signed run token when a game starts (anti-cheat: proves how long a run lasted).
const crypto = require("crypto");
module.exports = (req, res) => {
  const ts = Date.now(), nonce = crypto.randomBytes(6).toString("hex");
  const sig = crypto.createHmac("sha256", process.env.SUBMIT_SECRET).update(ts + "." + nonce).digest("hex");
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ token: `${ts}.${nonce}.${sig}` });
};
