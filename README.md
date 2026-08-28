# Copperfield

Marketing site for [copperfield.ie](https://copperfield.ie) — **Site v1**.

## Stack (aligned with Kigho)

- Next.js (React), TypeScript, Tailwind CSS v4
- Framer Motion for subtle viewport animations
- System UI typography, olive + slate palette

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy (Vercel + copperfield.ie)

The domain currently points at GoDaddy Website Builder. Replace it with Vercel:

### 1. Deploy to Vercel

```bash
npm install
npx vercel login
npx vercel link          # create/link project: copperfield-web
npx vercel --prod        # production deploy
```

Or push this repo to GitHub and import it at [vercel.com/new](https://vercel.com/new) (same Vercel account as Kigho).

### 2. Add domains in Vercel

In the project → **Settings → Domains**, add:

- `copperfield.ie`
- `www.copperfield.ie`

Set `www.copperfield.ie` to redirect to `copperfield.ie` (or the reverse — match your preference).

### 3. Update GoDaddy DNS

In GoDaddy → **Domain → DNS** for `copperfield.ie`, remove records that point `@` / `www` at GoDaddy Website Builder, then add:

| Type  | Name | Value                 |
| ----- | ---- | --------------------- |
| A     | `@`  | `76.76.21.21`         |
| CNAME | `www`| `cname.vercel-dns.com`|

Use the exact records Vercel shows if they differ. Propagation can take up to an hour.

### 4. Verify

```bash
npm run build
curl -I https://copperfield.ie
```

You should see `server: Vercel` in the response headers.
