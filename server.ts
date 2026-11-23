import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/trip-idea', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return res.status(503).json({
        error: 'MISSING_API_KEY',
        message: 'Layanan Ide Trip sedang tidak tersedia karena konfigurasi server belum aktif.',
      });
    }

    const { destination, days, budget, interests, lang, pace, companions } = req.body ?? {};
    const safeLang = lang === 'en' ? 'en' : 'id';
    const safeDays = Math.min(Math.max(Number(days) || 7, 5), 14);
    const safeDestination = typeof destination === 'string' && destination.trim() ? destination.trim() : 'Japan';
    const safeBudget = typeof budget === 'string' && budget.trim() ? budget.trim() : 'Rp 35 - 50 juta / orang';
    const safeInterests = Array.isArray(interests) && interests.length > 0 ? interests.join(', ') : 'Culture, food, nature';
    const safePace = typeof pace === 'string' ? pace : 'balanced';
    const safeCompanions = typeof companions === 'string' ? companions : 'couple';

    const systemInstruction =
      safeLang === 'id'
        ? `Anda adalah konsultan perjalanan berpengalaman di Travajoy (agensi travel butik Indonesia untuk FIT).
Tulis draft ide perjalanan yang jujur, spesifik, dan membumi dalam Bahasa Indonesia alami (pakai "kami" dan "Anda", jangan "kita").
ATURAN KETAT:
- DILARANG menggunakan tanda pisah panjang (em dash). Gunakan koma, titik, atau tanda kurung.
- DILARANG menggunakan emoji.
- DILARANG menggunakan frasa klise brosur: "pengalaman tak terlupakan", "nikmati keindahan", "surga tersembunyi", "wujudkan liburan impian", "dengan senang hati kami", "solusi terbaik", "mengeksplorasi keajaiban", "petualangan seru menanti", "tak hanya... tetapi juga...", "Siap untuk".
- Sebutkan nama kawasan nyata, kereta/transportasi, makanan spesifik, cuaca/musim yang jujur termasuk kekurangannya bila relevan.
- Buat tepat ${safeDays} hari dengan ringkasan 1-2 kalimat konkret per hari.`
        : `You are a seasoned travel consultant at Travajoy, a boutique Indonesian travel agency for FIT travelers.
Write an honest, specific, grounded trip draft in natural English.
STRICT RULES:
- NEVER use em dashes. Use commas, periods, or parentheses.
- NEVER use emojis.
- NEVER use brochure cliches: "embark on a journey", "unforgettable", "unlock", "seamless", "curated", "tapestry", "elevate your", "hidden gem", "bucket list", "whether you're", "look no further", "dive into", "nestled", "immerse yourself", "dream vacation awaits".
- Name real neighborhoods, trains, specific dishes, and honest seasonal notes including drawbacks when relevant.
- Create exactly ${safeDays} days with 1-2 concrete sentences per day.`;

    const prompt =
      safeLang === 'id'
        ? `Buatkan draft ide itinerary ${safeDays} hari ke ${safeDestination} untuk ${safeCompanions}, ritme ${safePace}, perkiraan budget ${safeBudget}, minat: ${safeInterests}.`
        : `Create a ${safeDays}-day draft itinerary idea for ${safeDestination} for ${safeCompanions}, ${safePace} pace, estimated budget ${safeBudget}, interests: ${safeInterests}.`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              overview: { type: Type.STRING },
              bestMonthsNote: { type: Type.STRING },
              practicalTip: { type: Type.STRING },
              days: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.INTEGER },
                    location: { type: Type.STRING },
                    summary: { type: Type.STRING },
                  },
                  required: ['day', 'location', 'summary'],
                },
              },
            },
            required: ['title', 'overview', 'bestMonthsNote', 'practicalTip', 'days'],
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      return res.json({ idea: parsed });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      console.error('Gemini trip-idea error:', msg);
      return res.status(502).json({
        error: 'UPSTREAM_ERROR',
        message:
          safeLang === 'id'
            ? 'Gagal menyusun ide perjalanan saat ini. Silakan coba beberapa saat lagi atau langsung konsultasi lewat WhatsApp.'
            : 'Could not generate a trip idea right now. Please try again shortly or message us on WhatsApp.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TRAVAJOY server running at http://localhost:${PORT}`);
  });
}

startServer();
