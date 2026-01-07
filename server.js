import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// 🔥 Раздача widget.js как ES-module
app.use(
  "/widget",
  express.static(path.join(__dirname, "widget"), {
    setHeaders(res, filePath) {
      if (filePath.endsWith(".js")) {
        res.setHeader("Content-Type", "text/javascript");
        res.setHeader("Access-Control-Allow-Origin", "*");
      }
    },
  })
);

// ===== Chat API =====
app.post("/chat", async (req, res) => {
  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "Отвечай коротко. Если вопрос простой — дай только ответ.",
          },
          { role: "user", content: req.body.message },
        ],
        max_tokens: 100,
      }),
    });

    const data = await r.json();

    if (!r.ok) {
      return res.json({
        reply: data.error?.message || "OpenAI error",
      });
    }

    res.json({
      reply: data.choices?.[0]?.message?.content || "Нет ответа",
    });
  } catch (e) {
    console.error(e);
    res.json({ reply: "Ошибка сервера" });
  }
});

app.listen(3000, () =>
  console.log("🚀 Server running on port 3000")
);
