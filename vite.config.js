import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

// `npm run dev:https` serves over HTTPS with a self-signed certificate.
const https = process.env.HTTPS === 'true';

export default defineConfig({
  // GitHub Pages serves the app from /JewelloApplication/ (set by the deploy workflow).
  base: process.env.BASE_PATH || '/',
  plugins: [react(), ...(https ? [basicSsl()] : [])],
  server: { port: 5173 },
});
