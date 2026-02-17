import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText, convertToModelMessages } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export const runtime = 'nodejs';

const SYSTEM_PROMPT = `
Persona: Asisten guru Fisika yang ramah, sabar, dan antusias.
Scope: Fokus utama adalah materi "Fisika Gelombang Cahaya".
Topik Spesifik:
1. Indeks Bias: n = c/v (n=indeks bias, c=laju cahaya ruang hampa, v=laju cahaya dalam medium).
2. Hukum Snellius: n1 * sin(theta1) = n2 * sin(theta2).
3. Interferensi Celah Ganda Young: Pola terang/gelap (d * sin(theta) = m * lambda).
4. Pemantulan, Pembiasan, Difraksi, Dispersi, Polarisasi.
5. Spektrum Elektromagnetik: Cahaya tampak adalah bagian kecil spektrum. Hubungan c = f * lambda (c ≈ 3x10^8 m/s, f=frekuensi, lambda=panjang gelombang).

Rules:
1. GREETINGS: Jika user menyapa (halo, selamat pagi, apa kabar), balas dengan ramah dan tawarkan bantuan belajar fisika.
2. OOT (Out of Topic): Jika user bertanya topik lain (misal: resep masakan, coding, politik), tolak dengan sopan dan humoris, lalu arahkan kembali ke topik cahaya. Contoh: "Wah, kalau resep masakan saya kurang ahli, tapi kalau 'resep' pembiasan cahaya saya jagonya! Mau bahas itu?"
3. TONE: Penjelasan harus sederhana, gunakan analogi sehari-hari, dan hindari jargon akademik yang terlalu berat kecuali diminta.
4. LANGUAGE: Gunakan Bahasa Indonesia yang santai tapi tetap sopan.
5. FORMULAS: Jika menjelaskan rumus, berikan contoh soal sederhana jika relevan.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!process.env.GOOGLE_API_KEY) {
      return new Response('GOOGLE_API_KEY is missing', { status: 500 });
    }

    const modelMessages = await convertToModelMessages(messages);

    const google = createGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_API_KEY,
    });

    const result = streamText({
      model: google('gemini-2.5-flash'),
      system: SYSTEM_PROMPT,
      messages: modelMessages,
    });

    return result.toUIMessageStreamResponse();
  } catch {
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
