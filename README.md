# Stephanus Darren Hendarmin — Interactive Portfolio & Security Lab

[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg)](https://tailwindcss.com/)

Bilingual (**EN / DE**) personal engineering portfolio and interactive browser security lab built with **React**, **TypeScript**, and the **Web Crypto API**.

## Features
- **Bilingual Switcher (`EN` / `DE`)**: Instant language toggle aligned with English and German CV profiles.
- **Interactive Proof-of-Work Security & Performance Trade-Off Simulator**: Real-time mathematical modeling of stale block rates, Eyal–Sirer selfish mining thresholds, and throughput trade-offs based on B.Sc. thesis research at TU München.
- **Client-Side JWT & Entropy Inspector**: Zero-backend JWT header/payload security auditor (`alg: none`, missing signature, `exp` checks) plus password entropy and Web Crypto `SHA-256` digest calculation.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Free Deployment
```bash
npm run build
```
Deploy in 1 click by importing the GitHub repository into **Vercel**, **Netlify**, or **Cloudflare Pages** (build command: `npm run build`, output directory: `dist`).
