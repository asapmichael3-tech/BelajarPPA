# E-Aham Digital Magazine

E-Aham adalah platform digital magazine modern berbasis Next.js 15, TypeScript, Tailwind CSS, Prisma, PostgreSQL, JWT auth, dan arsitektur modular yang siap dikembangkan ke production.

## Highlight

- Next.js 15 App Router dengan SEO metadata, `robots.ts`, dan `sitemap.ts`
- Prisma ORM + PostgreSQL schema lengkap untuk magazine ecosystem
- JWT authentication + refresh token strategy + RBAC (`USER`, `AUTHOR`, `MODERATOR`, `ADMIN`)
- Modern magazine UI dengan homepage editorial, dashboard analytics, article listing, dan reader shell
- Auth pages, protected dashboard, role-aware workspace, admin edition CRUD, dan author article studio
- REST API modular untuk auth, articles, editions, comments, bookmarks, dan analytics
- Security baseline: bcrypt, Zod validation, rate limiting, CSP header, protected routes
- Seed data dummy untuk demo role, artikel, edisi, komentar, bookmark, analytics

## Tech Stack

- Frontend: Next.js 15+, TypeScript, Tailwind CSS, shadcn-style UI primitives, Framer Motion, Zustand, TanStack Query
- Backend: Next.js Route Handlers (REST API)
- Database: PostgreSQL + Prisma
- Auth: JWT + RBAC
- Storage ready: Cloudinary/Supabase URL fields
- Deployment ready: Vercel + Railway/Supabase PostgreSQL

## Struktur Folder

```text
.
|-- docs/
|   `-- api-reference.md
|-- prisma/
|   |-- migrations/
|   |-- schema.prisma
|   `-- seed.ts
|-- src/
|   |-- app/
|   |   |-- api/
|   |   |-- article/[slug]/
|   |   |-- articles/
|   |   |-- dashboard/
|   |   |-- magazine/[slug]/
|   |   |-- globals.css
|   |   |-- layout.tsx
|   |   |-- page.tsx
|   |   |-- robots.ts
|   |   `-- sitemap.ts
|   |-- components/
|   |-- data/
|   |-- hooks/
|   |-- lib/
|   |-- providers/
|   |-- store/
|   `-- types/
|-- .env.example
|-- next.config.ts
|-- package.json
|-- tailwind.config.ts
`-- tsconfig.json
```

## Instalasi

1. Install dependency
```bash
npm install
```

2. Copy environment
```bash
cp .env.example .env
```

3. Generate Prisma client
```bash
npx prisma generate
```

4. Jalankan migration
```bash
npx prisma migrate dev
```

5. Seed database
```bash
npm run prisma:seed
```

6. Jalankan development server
```bash
npm run dev
```

## Akun Dummy

- Admin: `admin@eaham.id` / `Password123`
- Moderator: `moderator@eaham.id` / `Password123`
- Author: `author@eaham.id` / `Password123`
- User: `user@eaham.id` / `Password123`

## Workflow Role

- `USER`: membaca artikel/edisi, bookmark, komentar, follow author
- `AUTHOR`: create/edit draft, submit review, lihat analytics artikel
- `MODERATOR`: review artikel, moderasi komentar, manage category dan featured content
- `ADMIN`: kontrol penuh user, edition, analytics, ads/banner, settings, logs

## Feature Coverage

- Homepage editorial premium
- Article detail page
- Edition reader shell untuk PDF/flipbook
- Search & filter articles
- CMS dashboard analytics dan role-aware tabs
- Auth endpoints
- Login/register UI
- Magazine edition management UI + API
- Author article editor dengan TipTap
- Bookmark, like, dan comment API + article interaction UI

## Production Notes

- Ganti `sanitizeHtml` dengan sanitizer yang lebih matang seperti DOMPurify di sisi render content.
- Tambahkan refresh token rotation dan blacklist persistence di database untuk skenario production ketat.
- Integrasikan Cloudinary/Supabase upload widget di dashboard author/admin.
- Hubungkan page ke query server/state nyata memakai TanStack Query di layer data fetching.
- Tambahkan email verification, forgot password, dan newsletter worker via queue/background job.

## Deployment

Lihat panduan lengkap di [docs/deployment-guide.md](/D:/KULIAH/Smstr.6/Pak%20Kevin/PPA%203/docs/deployment-guide.md).
