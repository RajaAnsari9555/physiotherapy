# [clinic name] — Physiotherapy Clinic Website

Single-page static Next.js website built for **[clinic name]** with an interactive 3D body guide (`/body.glb`), Tailwind CSS, Motion (`motion/react`), and Three.js (`@react-three/fiber` & `@react-three/drei`).

## Customising Clinic Placeholders

All clinic details are centralised in [`src/data/clinic.ts`](src/data/clinic.ts):

- `[clinic name]`
- `[name, qualification, registration number, years]`
- `[address]`
- `[phone]`, `[whatsapp]`, `[email]`, `[details]`
- `[hours]`
- `[session duration]`, `[session fee]`

Update those strings in `src/data/clinic.ts` (and `src/app/layout.tsx` metadata) before deploying.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Building the Static Export

```bash
npm run build
```

Next.js generates the static site in the `out/` directory (`output: "export"` in `next.config.ts`).

## Deploying to Cloudflare Pages

### Option 1: Cloudflare Dashboard (Git integration)
1. Push this repository to GitHub or GitLab.
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Set:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`

### Option 2: Direct CLI Upload (`wrangler`)
```bash
npm run build
npx wrangler pages deploy out --project-name physiotherapy-clinic
```

> Note: Cloudflare Pages enforces a 25 MiB per-file asset limit. `public/body.glb` is optimised below that limit for fast mobile loading and Pages deployment; the original unoptimised source GLB is preserved in `raw-assets/`.
