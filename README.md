# WebNikah — Undangan Pernikahan Digital + Manager

Aplikasi all-in-one untuk membuat, mengelola, dan membagikan undangan
pernikahan digital. Dibangun dengan **Next.js 15 (App Router)**,
**Tailwind CSS v4**, **PostgreSQL + Drizzle ORM**, dan **better-auth**.

## Fitur

### Public Undangan (`/[slug]`)
- Tampilan responsif yang cerah & elegan.
- **3 template siap pakai**: Blossom Pink, Golden Sunset, Fresh Mint.
- Overlay "Buka Undangan" + nama tamu personal via `?t=<token>` atau `?to=<nama>`.
- Countdown menuju hari H, lokasi akad/resepsi, Google Maps & salin alamat.
- Galeri foto, cerita cinta (timeline), quote, RSVP, ucapan & doa.

### Dashboard Manager (`/dashboard`)
- Auth email + password (better-auth).
- CRUD undangan dengan **template switcher** & warna aksen custom.
- Manajemen tamu: tambah, hapus, generate **link personal unik** per tamu.
- Daftar RSVP dengan ringkasan kehadiran.
- Moderasi ucapan / doa (tampil / sembunyikan).
- Upload galeri foto via URL.
- Editor cerita cinta (timeline).

## Setup

### 1. Install dependencies

```powershell
npm install
```

### 2. Setup database

Edit `.env` (copy dari `.env.example`):

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/web_nikah"
BETTER_AUTH_SECRET="ganti-dengan-string-acak-32-karakter"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Generate `BETTER_AUTH_SECRET`:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Push schema ke database (membuat semua tabel sekaligus):

```powershell
npm run db:push
```

### 3. (Opsional) Seed data demo

```powershell
npm run db:seed
```

### 4. Jalankan

```powershell
npm run dev
```

Buka:
- Landing: http://localhost:3000
- Demo Template: http://localhost:3000/demo
- Dashboard: http://localhost:3000/dashboard (perlu daftar dulu)
- Public Undangan (setelah seed): http://localhost:3000/rara-bagas

## Struktur

```
src/
├── app/
│   ├── (public)
│   │   ├── page.tsx                    # Landing
│   │   ├── demo/                       # Galeri template
│   │   ├── demo-[id]/                  # Preview template
│   │   └── [slug]/                     # Halaman undangan publik
│   ├── sign-in, sign-up                # Auth pages
│   ├── dashboard/                      # Manager UI (protected)
│   │   └── invitations/
│   │       ├── new/                    # Create invitation
│   │       └── [id]/                   # Edit + tabs (guests/rsvp/...)
│   └── api/
│       ├── auth/[...all]               # better-auth route
│       └── invitations/[id]/rsvp       # Public RSVP endpoint
├── templates/                          # Template plugins (blossom, sunset, mint)
├── db/                                 # Drizzle schema + client
├── lib/                                # auth, session, utils, invitations
└── middleware.ts                       # Route protection
```

## Menambah Template Baru

1. Buat file baru di `src/templates/mytemplate.tsx` yang export default
   sebuah `TemplateComponent`.
2. Daftarkan di `src/templates/index.ts` (`TEMPLATES['mytemplate'] = {...}`).
3. Otomatis muncul di dashboard sebagai pilihan template.

## Stack

| Layer | Pilihan |
|---|---|
| UI | Next.js 15 App Router, React 19, Tailwind v4 |
| DB | PostgreSQL + Drizzle ORM (`postgres-js` driver) |
| Auth | better-auth + drizzle adapter |
| Bahasa | Indonesia |

## Catatan

- Foto-foto demo menggunakan Unsplash. Untuk produksi, host gambar di
  Cloudinary / S3 / dsb. Domain tambahan dapat ditambah di
  `next.config.ts`.
- Music URL & cover image disimpan sebagai URL (bukan upload). Integrasi
  upload bisa ditambahkan kemudian.
