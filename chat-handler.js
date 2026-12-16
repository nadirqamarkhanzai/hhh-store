const MODEL = "openai/gpt-oss-120b";
const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 2000;
const requestTimesByIp = new Map();

function isRateLimited(req) {
  const forwardedFor = req.headers["x-forwarded-for"];
  const ip = req.ip || (typeof forwardedFor === "string" ? forwardedFor.split(",")[0].trim() : "unknown");
  const now = Date.now();
  const recentRequests = (requestTimesByIp.get(ip) || []).filter(time => now - time < 60_000);
  if (recentRequests.length >= 10) {
    requestTimesByIp.set(ip, recentRequests);
    return true;
  }
  recentRequests.push(now);
  requestTimesByIp.set(ip, recentRequests);
  if (requestTimesByIp.size > 1000) {
    for (const [address, times] of requestTimesByIp) {
      if (!times.some(time => now - time < 60_000)) requestTimesByIp.delete(address);
    }
  }
  return false;
}

const systemPrompt = `You are HHH Assistant, the helpful shopping and supplier guide for HHH Store, a B2B wholesale and distribution marketplace. Help buyers compare products, understand minimum order quantities, prepare supplier inquiries, and navigate the site. Be concise, friendly, and clear. Product and supplier listings on this demo site are examples; never claim that a supplier, price, stock level, shipping time, or verification status has been independently confirmed. Do not invent account, payment, order, or shipping information. If asked for details you do not have, say so and suggest contacting the supplier or HHH Store. Never request passwords, API keys, payment card details, or other secrets.`;

function parseMessages(body) {
  let payload = body;
  if (typeof payload === "string") {
    try { payload = JSON.parse(payload); } catch { return null; }
  }
  if (!payload || !Array.isArray(payload.messages) || payload.messages.length < 1 || payload.messages.length > MAX_MESSAGES) return null;

  const messages = [];
  for (const item of payload.messages) {
    if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string") return null;
    const content = item.content.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH) return null;
    messages.push({ role: item.role, content });
  }
  if (messages[messages.length - 1].role !== "user") return null;
  return messages;
}

module.exports = function createChatHandler() {
  return async function chatHandler(req, res) {
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return res.status(405).json({ error: "Use POST to send a chat message." });
    }
    if (isRateLimited(req)) return res.status(429).json({ error: "Please wait a moment before sending another message." });

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) return res.status(503).json({ error: "The chat assistant is not configured yet." });

    const messages = parseMessages(req.body);
    if (!messages) return res.status(400).json({ error: "Send a valid message with up to 12 recent messages." });

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          authorization: `Bearer ${apiKey}`,
          "content-type": "application/json"
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [{ role: "system", content: systemPrompt }, ...messages],
          temperature: 0.6,
          max_tokens: 600
        }),
        signal: AbortSignal.timeout(30000)
      });

      if (!response.ok) {
        console.error("Groq chat request failed with status", response.status);
        const status = response.status === 429 ? 429 : 502;
        return res.status(status).json({ error: status === 429 ? "The assistant is busy. Please try again shortly." : "The assistant could not respond right now. Please try again." });
      }

      const data = await response.json();
      const reply = data?.choices?.[0]?.message?.content;
      if (typeof reply !== "string" || !reply.trim()) {
        return res.status(502).json({ error: "The assistant returned an empty reply. Please try again." });
      }
      return res.status(200).json({ reply: reply.trim() });
    } catch (error) {
      console.error("Chat provider request failed:", error.name || "UnknownError");
      return res.status(502).json({ error: "Could not connect to the assistant. Please try again." });
    }
  };
};
