# SurakshaAI — AEGIS FLOW

**Your Digital World. Protected Intelligently.**
Live: https://suraksha-ai-7uun.vercel.app

Designed and built by Gujjala Ganga Chandu.

## What it does

- **URL risk checker** — paste a suspicious link and get a 0–100 risk score with every warning sign explained (HTTPS, raw IP, punycode look-alikes, hyphen-stuffed fake brands, OTP/prize bait words, high-abuse endings). Runs locally in the browser; the link is never sent to a server.
- **Password safety** — checklist + entropy estimate + passphrase generator. Passwords are never sent or stored; only scores can be saved.
- **Local workspace** — sign up / sign in instantly (no confirmation email). Accounts live in the browser as salted SHA-256 hashes.
- **Honest dashboard** — security score, risk breakdown donut, risk trend and password health built only from checks saved in that browser. No saved checks, no invented numbers.
- **Local safety chat** — answers from saved checks and built-in guidance (links, OTP scams, fraud steps). Honestly labelled; no fake AI backend.

## Honest limits

The URL check is a heuristic first check of the link itself, not a live threat-intelligence scan and not a guarantee of safety. Accounts and history are per-browser until a real backend is connected.

## Run locally

```bash
npm ci --ignore-scripts
npm run build
npm start
```

Next.js + React + Tailwind. AEGIS FLOW design: Arctic White `#F7FAFC`, Deep Navy `#14243A`, Electric Cobalt `#326BFF`, Aqua Teal `#28C6B7`, Coral `#F16B6B` for threats.
