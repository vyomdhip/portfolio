# Vyomdhip P — Portfolio

Personal developer portfolio showcasing full-stack Java and MERN applications, experience, skills, and interactive UI animations.

**Live site:** https://vyomdhipportfolio.netlify.app/

## Tech stack

- React 19
- Vite
- Tailwind CSS 4
- Framer Motion
- AOS (Animate On Scroll)
- EmailJS
- React QR Code
- WebGL (fluid splash cursor)

## Run locally

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Deployment & environment variables

Deployed on **Netlify** from the Vite production build (`npm run build` → `dist/`).

Create a `.env.local` file in the project root (and configure the same keys under Netlify environment variables for Builds) to enable EmailJS contact form submissions — otherwise the form falls back to your default email client:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

---

Built during the placement training program at [TAP Academy](https://thetapacademy.com/) (full-stack development, AI and augmented reality training).
