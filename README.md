# Chatbot Fisika Gelombang Cahaya

Aplikasi chatbot edukasi fisika yang fokus pada topik Gelombang Cahaya. Chatbot ini dirancang untuk membantu siswa memahami konsep secara interaktif melalui penjelasan ringkas, contoh sederhana, serta dukungan penulisan rumus dengan format LaTeX.

## Ringkasan

Chatbot menggunakan Next.js App Router dan AI SDK untuk menghasilkan jawaban berbasis streaming. Sistem prompt membatasi konteks pada materi Gelombang Cahaya sehingga respons tetap relevan untuk pembelajaran fisika.

## Fitur Utama

- Antarmuka chat responsif dengan auto-scroll dan auto-resize textarea
- Rendering LaTeX menggunakan KaTeX
- Streaming respons agar terasa real-time
- Penjagaan topik agar tetap fokus pada Gelombang Cahaya
- Tombol saran pertanyaan untuk memulai percakapan

## Arsitektur Singkat

- UI: `app/page.tsx` mengelola tampilan chat, input pengguna, dan rendering Markdown/LaTeX
- API: `app/api/chat/route.ts` memproses permintaan, mengubah pesan ke format model, lalu mengalirkan respons
- Model: Gemini 2.5 Flash melalui `@ai-sdk/google`

## Teknologi

- Next.js (App Router)
- React 19
- AI SDK (`ai`, `@ai-sdk/react`, `@ai-sdk/google`)
- Tailwind CSS v4
- React Markdown + KaTeX

## Instalasi

```bash
npm install
```

## Konfigurasi Environment

Tambahkan environment variable berikut di `.env.local` atau di dashboard Vercel:

```bash
GOOGLE_API_KEY=your_api_key
```

## Menjalankan Lokal

```bash
npm run dev
```

Akses aplikasi di `http://localhost:3000`.

## Build Produksi

```bash
npm run build
npm run start
```

## Deploy ke Vercel

1. Import repository ke Vercel
2. Tambahkan `GOOGLE_API_KEY` pada Environment Variables
3. Deploy

Endpoint `/api/chat` berjalan sebagai fungsi server dinamis.

## Sub Bab Penelitian: Integrasi Chatbot pada Fisika Gelombang Cahaya

### Latar Belakang

Gelombang cahaya adalah materi fisika yang sering memerlukan visualisasi konsep serta pemahaman rumus. Chatbot berbasis AI dapat menjadi media pembelajaran interaktif yang menyediakan penjelasan cepat, contoh, dan latihan sederhana sesuai kebutuhan siswa.

### Ruang Lingkup Materi

Chatbot difokuskan pada topik:

- Indeks bias dan konsep kecepatan cahaya dalam medium
- Hukum Snellius dan pembiasan
- Interferensi celah ganda Young
- Pemantulan, difraksi, dispersi, polarisasi
- Spektrum elektromagnetik dan hubungan `c = f × λ`

### Pendekatan Integrasi

- Sistem prompt membatasi topik agar jawaban konsisten dengan materi gelombang cahaya
- Format jawaban menggunakan bahasa Indonesia yang sederhana
- Rumus disajikan dalam LaTeX untuk meningkatkan keterbacaan akademik
- Contoh soal diberikan secara kontekstual saat relevan

### Tujuan Evaluasi Penelitian

- Mengukur relevansi jawaban chatbot terhadap topik gelombang cahaya
- Menilai kejelasan penjelasan konsep dan rumus bagi siswa
- Menguji pengalaman pengguna saat pembelajaran mandiri

### Indikator yang Dapat Digunakan

- Tingkat kesesuaian topik (topic adherence)
- Tingkat keterpahaman jawaban oleh siswa
- Kualitas penyajian rumus dan contoh
- Responsivitas sistem terhadap pertanyaan berulang atau variasi istilah

## Struktur Direktori

- `app/page.tsx` tampilan UI dan logika interaksi chat
- `app/api/chat/route.ts` API handler untuk streaming jawaban
- `app/globals.css` styling global

## Lisensi

Gunakan sesuai kebutuhan penelitian dan pembelajaran.
