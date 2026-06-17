# Deployment Guide

## 1. Frontend on Vercel

- Import repository ke Vercel
- Framework preset: `Next.js`
- Tambahkan environment variables dari `.env.example`
- Build command: `npm run build`
- Output handled automatically by Vercel

## 2. Database on Railway / Supabase

- Buat PostgreSQL instance
- Salin connection string ke `DATABASE_URL` dan `DIRECT_URL`
- Jalankan:
```bash
npx prisma migrate deploy
npm run prisma:seed
```

## 3. Storage

- Cloudinary:
  - Simpan `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
  - Gunakan signed upload pada dashboard admin/author
- Alternatif Supabase Storage:
  - Buat bucket `magazines` dan `thumbnails`
  - Simpan public URL di field Prisma `coverImage`, `thumbnail`, `pdfUrl`

## 4. Security Checklist

- Aktifkan HTTPS only cookies di production
- Gunakan secret JWT yang panjang dan acak
- Tambahkan DB-backed refresh token rotation
- Pasang WAF/rate limit tambahan di edge provider
- Audit CSP sesuai third-party script yang dipakai

## 5. Scaling Notes

- Gunakan ISR/SSR hybrid untuk homepage, article, dan edition page
- Tambahkan Redis untuk rate limit, session invalidation, dan caching analytics
- Pisahkan ingestion analytics ke queue worker
- Gunakan CDN image transformation dari Cloudinary

## 6. Suggested Next Integrations

- TipTap editor lengkap untuk author dashboard
- `react-pdf` + flipbook library untuk reader
- Email service untuk verification dan forgot password
- Background worker untuk newsletter dan notifications
