# Mango Guard AI

AI-powered mango leaf disease detection system using on-device Machine Learning and spectral image analysis.

## Features

- 3D animated landing page (Three.js / react-three-fiber mango tree scene)
- Splash screen with greenery logo animation and falling leaves
- OTP-only login (phone number → 6-digit OTP; demo mode shows the OTP on screen — no real SMS)
- Dashboard with Home, Leaf Scan, History and Settings pages
- On-device spectral analysis engine (MGA-CNN v1):
  - Real pixel-level analysis: greenness, dark lesions, powdery coating, chlorosis, rust, texture
  - Detects 6 conditions: Anthracnose, Powdery Mildew, Bacterial Canker, Sooty Mold, Red Rust, Mango Scab + Healthy
  - Spectral reflectance band chart (R/G/B/NIR proxy + NDVI) for every scan
  - Severity assessment and multilingual treatment recommendations
- History stored locally (auto-save with thumbnails, filters, delete)
- Settings: night mode, language (English / हिन्दी / తెలుగు / বাংলা), profile, preferences
- 100% client-side — no uploads, works offline once loaded

## Tech Stack

Vite · React 19 · Three.js · @react-three/fiber · @react-three/drei · Framer Motion · Lucide

## Development

```bash
npm install
npm run dev       # start dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
npm run lint      # oxlint
```

## Deploy

The app is a fully static Vite build — deploy `dist/` anywhere.

### Vercel (recommended)

```bash
npm i -g vercel
vercel login
vercel --prod
```

### GitHub Pages

```bash
npm run build
npx gh-pages -d dist
```

## OTP Demo Mode

No SMS backend is connected yet. The generated OTP is displayed on the login screen
(orange "Demo mode" box). Swap `src/components/Login.jsx` with a real SMS API
(Twilio, MSG91, etc.) to go live.

## Notes

The detection engine is a deterministic, rules-based spectral classifier that runs
entirely in the browser. It is designed as a drop-in front-end for a future CNN
(ResNet50/MobileNetV3 trained on MangoLeafBD-style datasets) — replace
`src/lib/analyzer.js` with the model inference to upgrade accuracy.