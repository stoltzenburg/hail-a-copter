// Verifies the run token + plausibility, then forwards to the Supabase Edge Function `submit-score`.
const crypto = require("crypto");
const FN = "https://zldbhfxzcymtzjszmmev.supabase.co/functions/v1/submit-score";
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  const { name, score, level, token } = req.body || {};
  const [ts, nonce, sig] = String(token || "").split(".");
  const good = crypto.createHmac("sha256", process.env.SUBMIT_SECRET).update(ts + "." + nonce).digest("hex");
  if (!sig || sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return res.status(403).json({ error: "bad token" });
  const elapsed = (Date.now() - Number(ts)) / 1000;
  if (elapsed > 3600) return res.status(403).json({ error: "token expired" });
  if (!(score >= 0) || score > 1000 + elapsed * 300 || level > 1 + elapsed / 8) return res.status(422).json({ error: "implausible run" });
  const r = await fetch(FN, { method: "POST", headers: { "content-type": "application/json", "x-submit-secret": process.env.SUBMIT_SECRET }, body: JSON.stringify({ name, score, level }) });
  res.status(r.ok ? 200 : 502).json({ ok: r.ok });
};
