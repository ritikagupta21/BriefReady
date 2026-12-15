/* ==========================================================================
   BriefReady — Lightweight Local & Public-Publish Server
   Zero external dependencies (Node.js built-ins only).
   - Serves static BriefReady files on http://localhost:3000
   - Serves published generated sites at /sites/<siteId>/
   - POST /api/chat    -> Modern AI-powered assistant (Gemini/OpenAI or built-in)
   - POST /api/publish -> Saves generated site & returns public live URL
   ========================================================================== */

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { spawn } = require("child_process");

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = __dirname;
const PUBLISHED_DIR = path.join(ROOT_DIR, "published");
const DEPLOYMENTS_DB = path.join(PUBLISHED_DIR, "deployments.json");
const CARTS_DB = path.join(PUBLISHED_DIR, "carts.json");

if (!fs.existsSync(PUBLISHED_DIR)) {
  fs.mkdirSync(PUBLISHED_DIR, { recursive: true });
}

function recordDeployment(entry) {
  let list = [];
  try {
    if (fs.existsSync(DEPLOYMENTS_DB)) {
      list = JSON.parse(fs.readFileSync(DEPLOYMENTS_DB, "utf8")) || [];
    }
  } catch {
    list = [];
  }
  const idx = list.findIndex((d) => d.siteId === entry.siteId);
  if (idx !== -1) {
    list[idx] = { ...list[idx], ...entry, updatedAt: new Date().toISOString() };
  } else {
    list.unshift({ ...entry, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }
  fs.writeFileSync(DEPLOYMENTS_DB, JSON.stringify(list.slice(0, 50), null, 2), "utf8");
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".pdf": "application/pdf"
};

// Public tunnel state (localhost.run via OpenSSH, zero-auth)
let publicTunnelOrigin = null;
let tunnelProc = null;

function ensurePublicTunnel() {
  if (publicTunnelOrigin) return Promise.resolve(publicTunnelOrigin);

  return new Promise((resolve) => {
    if (!tunnelProc) {
      try {
        tunnelProc = spawn(
          "ssh",
          [
            "-T",
            "-o",
            "StrictHostKeyChecking=no",
            "-o",
            "ServerAliveInterval=30",
            "-R",
            `80:localhost:${PORT}`,
            "nokey@localhost.run"
          ],
          { stdio: ["ignore", "pipe", "pipe"] }
        );

        const onData = (chunk) => {
          const text = chunk.toString();
          const match = text.match(/https:\/\/[a-z0-9.-]+\.lhr\.life/i);
          if (match && !publicTunnelOrigin) {
            publicTunnelOrigin = match[0];
            console.log("[Tunnel] Public URL active:", publicTunnelOrigin);
            resolve(publicTunnelOrigin);
          }
        };

        tunnelProc.stdout.on("data", onData);
        tunnelProc.stderr.on("data", onData);
        tunnelProc.on("exit", () => {
          tunnelProc = null;
          publicTunnelOrigin = null;
        });
      } catch (err) {
        resolve(null);
      }
    }

    setTimeout(() => resolve(publicTunnelOrigin), 4500);
  });
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 5 * 1024 * 1024) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

async function callExternalAI(message, history, lang, briefContext) {
  const systemPrompt =
    `You are BriefReady AI, a helpful, concise startup assistant inside the BriefReady web app. ` +
    `BriefReady turns vague client requests into structured, evidence-based project briefs (Confirmed, Unclear, Missing), drafts client questions, generates a deliverables checklist, and lets users build, preview, download as ZIP, and publish websites live. ` +
    `Respond in ${lang === "hi" ? "Hindi (हिंदी)" : "English"}. Keep answers practical, accurate, and concise.` +
    (briefContext ? `\nCurrent workspace brief context: ${briefContext}` : "");

  // Option 1: Gemini API
  if (process.env.GEMINI_API_KEY) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      process.env.GEMINI_API_KEY
    )}`;
    const contents = (history || []).slice(-6).map((m) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: String(m.text || "") }]
    }));
    contents.push({ role: "user", parts: [{ text: message }] });

    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents
      })
    });
    if (resp.ok) {
      const json = await resp.json();
      const reply = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) return { reply, provider: "gemini" };
    }
  }

  // Option 2: OpenAI API
  if (process.env.OPENAI_API_KEY) {
    const messages = [
      { role: "system", content: systemPrompt },
      ...(history || []).slice(-6).map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: String(m.text || "")
      })),
      { role: "user", content: message }
    ];
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
        temperature: 0.5
      })
    });
    if (resp.ok) {
      const json = await resp.json();
      const reply = json?.choices?.[0]?.message?.content;
      if (reply) return { reply, provider: "openai" };
    }
  }

  return null;
}

function builtInAIReply(message, lang, briefContext) {
  const q = message.toLowerCase();
  const isHi = lang === "hi";

  if (/price|cost|quote|estimate|budget|चार्ज|कीमत|बजट/.test(q)) {
    return isHi
      ? "सटीक बजट तय करने से पहले स्कोप (पेजों की संख्या), फीचर्स (जैसे बुकिंग या पेमेंट), कंटेंट कौन देगा और डेडलाइन की पुष्टि करें। BriefReady में 'Confirmed' और 'Missing' कॉलम देखकर आप तुरंत सही अनुमान लगा सकते हैं।"
      : "Before quoting a price, lock down the page count, required features (like booking or payments), content ownership, and deadline. Check the Confirmed and Missing columns in BriefReady so you never underquote vague requests.";
  }

  if (/publish|live|url|deploy|host|पब्लिश|लाइव/.test(q)) {
    return isHi
      ? "अपनी वेबसाइट जनरेट करने के बाद लाइव प्रीव्यू में '🚀 Publish Live' पर क्लिक करें। आपको तुरंत एक शेयर करने योग्य लाइव पब्लिक URL मिल जाएगा, जिसे आप किसी भी ब्राउज़र में खोल सकते हैं।"
      : "After generating your website in the Build My Website preview, click '🚀 Publish Live' to publish your files and receive a real, shareable public live URL.";
  }

  if (/zip|download|export|डाउनलोड|ज़िप/.test(q)) {
    return isHi
      ? "वेबसाइट प्रीव्यू में 'Download Website (.zip)' दबाएं। इसमें index.html, styles.css, script.js और README.txt शामिल होते हैं जिन्हें अनज़िप करके सीधे ब्राउज़र में खोला जा सकता है।"
      : "Click 'Download Website (.zip)' inside the Build My Website preview to download a complete, ready-to-run package (index.html, styles.css, script.js, and README.txt).";
  }

  if (/vague|modern|quickly|asap|simple|अस्पष्ट/.test(q)) {
    return isHi
      ? "‘modern’, ‘simple’, ‘quickly’ या ‘ASAP’ जैसे शब्द अस्पष्ट होते हैं। BriefReady इन्हें 'Unclear' के रूप में चिह्नित करता है और क्लाइंट से 2-3 रेफरेंस साइट्स व सटीक तारीख पूछने के लिए प्रश्न तैयार करता है।"
      : "Words like 'modern', 'simple', 'quickly', and 'ASAP' are flagged as Unclear because clients and builders interpret them differently. BriefReady turns each one into a targeted client question (e.g., asking for 2–3 reference links or an exact launch date).";
  }

  if (briefContext) {
    return isHi
      ? `आपके वर्तमान ब्रीफ के अनुसार: ${briefContext}। आप 'Analyze Request' से नए बदलाव देख सकते हैं, 'Copy for Client' से प्रश्न भेज सकते हैं, या '✨ Build My Website' से पूरी वेबसाइट बना सकते हैं।`
      : `Based on your current workspace brief (${briefContext}): you can resolve Unclear/Missing items on the board, copy the targeted client questions, or click '✨ Build My Website' to generate, download as ZIP, and publish a live site.`;
  }

  return isHi
    ? "मैं BriefReady AI हूँ। आप मुझसे प्रोजेक्ट ब्रीफ, स्कोप स्पष्ट करने, अस्पष्ट शब्दों, वेबसाइट बिल्डर, ZIP डाउनलोड या लाइव पब्लिशिंग के बारे में कुछ भी पूछ सकते हैं—या सीधे क्लाइंट का संदेश पेस्ट करें!"
    : "I'm BriefReady AI. Ask me anything about clarifying vague client requests, estimating scope, using the Confirmed/Unclear/Missing board, or building, downloading (.zip), and publishing your website live!";
}

function serveStaticFile(res, filePath) {
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  // 1. API: Modern AI Chatbot
  if (req.method === "POST" && pathname === "/api/chat") {
    try {
      const body = await readJsonBody(req);
      const message = String(body.message || "").trim();
      const lang = body.lang === "hi" ? "hi" : "en";
      const history = Array.isArray(body.history) ? body.history : [];
      const briefContext = String(body.briefContext || "").trim();

      if (!message) {
        return sendJson(res, 400, { error: "Message is required" });
      }

      const external = await callExternalAI(message, history, lang, briefContext).catch(() => null);
      if (external) {
        return sendJson(res, 200, external);
      }

      return sendJson(res, 200, {
        reply: builtInAIReply(message, lang, briefContext),
        provider: "briefready-ai"
      });
    } catch (err) {
      return sendJson(res, 500, { error: "Chat processing failed" });
    }
  }

  // 2. API: Fast Universal AI Website Blueprint Generator
  if (req.method === "POST" && pathname === "/api/generate") {
    try {
      const body = await readJsonBody(req);
      const prompt = String(body.prompt || "").trim();
      const prefs = body.preferences || {};

      // Fast external LLM generation with 6s timeout if API key is configured
      if (process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6000);
        try {
          const schemaPrompt =
            `Generate a JSON object for a website based on this request: "${prompt}". ` +
            `Preferences: name="${prefs.siteName || ""}", style="${prefs.layout || "centered"}", primaryColor="${prefs.primaryColor || ""}", font="${prefs.font || "Inter"}". ` +
            `Return ONLY valid JSON with keys: siteName, tagline, heroBadge, ctaText, aboutText, ` +
            `items (array of 3 objects with {title, price, desc}), faqs (array of 3 objects with {q, a}), testimonials (array of 2 objects with {quote, author}).`;

          let jsonText = null;
          if (process.env.GEMINI_API_KEY) {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
              process.env.GEMINI_API_KEY
            )}`;
            const resp = await fetch(url, {
              method: "POST",
              signal: controller.signal,
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{ role: "user", parts: [{ text: schemaPrompt }] }],
                generationConfig: { responseMimeType: "application/json", temperature: 0.5, maxOutputTokens: 900 }
              })
            });
            if (resp.ok) {
              const data = await resp.json();
              jsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
            }
          } else if (process.env.OPENAI_API_KEY) {
            const resp = await fetch("https://api.openai.com/v1/chat/completions", {
              method: "POST",
              signal: controller.signal,
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
              },
              body: JSON.stringify({
                model: "gpt-4o-mini",
                response_format: { type: "json_object" },
                messages: [{ role: "user", content: schemaPrompt }],
                temperature: 0.5,
                max_tokens: 900
              })
            });
            if (resp.ok) {
              const data = await resp.json();
              jsonText = data?.choices?.[0]?.message?.content || null;
            }
          }

          clearTimeout(timer);
          if (jsonText) {
            const parsed = JSON.parse(jsonText);
            return sendJson(res, 200, { ok: true, mode: "llm", content: parsed });
          }
        } catch (err) {
          clearTimeout(timer);
        }
      }

      return sendJson(res, 200, { ok: true, mode: "instant", content: null });
    } catch (err) {
      return sendJson(res, 500, { error: "Generation failed" });
    }
  }

  // 3. API: Publish or Update Generated Website -> Real Public Live URL
  if (req.method === "POST" && pathname === "/api/publish") {
    try {
      const body = await readJsonBody(req);
      const files = Array.isArray(body.files) ? body.files : [];
      if (files.length === 0) {
        return sendJson(res, 400, { error: "No website files provided" });
      }

      const slug =
        String(body.siteName || "site")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "site";

      // Support Update Deployment by reusing existing siteId if valid
      const requestedId = String(body.siteId || "").replace(/[^a-z0-9-]/gi, "");
      const siteId = requestedId || `${slug}-${crypto.randomBytes(3).toString("hex")}`;
      const targetDir = path.join(PUBLISHED_DIR, siteId);
      fs.mkdirSync(targetDir, { recursive: true });

      for (const f of files) {
        const safeName = path.basename(String(f.name || ""));
        if (!safeName) continue;
        fs.writeFileSync(path.join(targetDir, safeName), String(f.content || ""), "utf8");
      }

      // Optional: Deploy to Vercel if VERCEL_TOKEN is configured
      const vercelToken = body.vercelToken || process.env.VERCEL_TOKEN;
      if (vercelToken) {
        try {
          const vercelResp = await fetch("https://api.vercel.com/v13/deployments", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${vercelToken}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              name: siteId,
              files: files.map((f) => ({
                file: path.basename(String(f.name || "")),
                data: String(f.content || "")
              })),
              projectSettings: { framework: null }
            })
          });
          if (vercelResp.ok) {
            const vData = await vercelResp.json();
            if (vData && vData.url) {
              const vercelUrl = `https://${vData.url}`;
              return sendJson(res, 200, {
                ok: true,
                siteId,
                localUrl: `http://localhost:${PORT}/sites/${siteId}/`,
                publicUrl: vercelUrl,
                isPublicTunnel: true,
                provider: "vercel"
              });
            }
          }
        } catch (err) {
          // Fall back to tunnel/local if Vercel call fails
        }
      }

      const localUrl = `http://localhost:${PORT}/sites/${siteId}/`;
      const tunnelOrigin = await ensurePublicTunnel();
      const publicUrl = tunnelOrigin ? `${tunnelOrigin}/sites/${siteId}/` : null;

      recordDeployment({
        siteId,
        siteName: String(body.siteName || slug),
        localUrl,
        publicUrl: publicUrl || localUrl,
        provider: publicUrl ? "tunnel" : "local"
      });

      return sendJson(res, 200, {
        ok: true,
        siteId,
        localUrl,
        publicUrl: publicUrl || localUrl,
        isPublicTunnel: Boolean(publicUrl),
        provider: publicUrl ? "tunnel" : "local"
      });
    } catch (err) {
      return sendJson(res, 500, { error: "Failed to publish website" });
    }
  }

  // 3b. API: List recent deployments
  if (req.method === "GET" && pathname === "/api/deployments") {
    try {
      const list = fs.existsSync(DEPLOYMENTS_DB)
        ? JSON.parse(fs.readFileSync(DEPLOYMENTS_DB, "utf8"))
        : [];
      return sendJson(res, 200, { ok: true, deployments: list });
    } catch {
      return sendJson(res, 200, { ok: true, deployments: [] });
    }
  }

  // 3c. API: Persistent Cart Storage (GET / POST /api/cart)
  if (pathname === "/api/cart") {
    const readCarts = () => {
      try {
        return fs.existsSync(CARTS_DB) ? JSON.parse(fs.readFileSync(CARTS_DB, "utf8")) : {};
      } catch {
        return {};
      }
    };

    if (req.method === "GET") {
      const cartKey = reqUrl.searchParams.get("cartKey") || "default";
      const carts = readCarts();
      return sendJson(res, 200, { ok: true, items: Array.isArray(carts[cartKey]) ? carts[cartKey] : [] });
    }

    if (req.method === "POST") {
      try {
        const body = await readJsonBody(req);
        const cartKey = String(body.cartKey || "default");
        const items = Array.isArray(body.items) ? body.items : [];
        const carts = readCarts();
        carts[cartKey] = items;
        fs.writeFileSync(CARTS_DB, JSON.stringify(carts, null, 2), "utf8");
        return sendJson(res, 200, { ok: true, items });
      } catch {
        return sendJson(res, 400, { error: "Invalid cart payload" });
      }
    }
  }

  // 3. Serve Published Websites: /sites/<siteId>/...
  if (pathname.startsWith("/sites/")) {
    const rel = pathname.slice("/sites/".length);
    const safeRel = path.normalize(rel).replace(/^(\.\.(\/|\\|$))+/, "");
    let fullPath = path.join(PUBLISHED_DIR, safeRel);
    if (fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory()) {
      fullPath = path.join(fullPath, "index.html");
    }
    return serveStaticFile(res, fullPath);
  }

  // 4. Serve Static BriefReady Files
  let targetPath = pathname === "/" ? "/index.html" : pathname;
  const safeStatic = path.normalize(targetPath).replace(/^(\.\.(\/|\\|$))+/, "");
  const fullStaticPath = path.join(ROOT_DIR, safeStatic);

  if (!fullStaticPath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  return serveStaticFile(res, fullStaticPath);
});

server.listen(PORT, () => {
  console.log(`BriefReady server running at http://localhost:${PORT}`);
  // Pre-warm public tunnel in background
  ensurePublicTunnel().catch(() => {});
});
