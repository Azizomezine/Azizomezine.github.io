import { defineConfig } from 'vite';
import { fr, en } from './src/content.js';
import { head, page, cv } from './src/render.js';

const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'";

// Pages are plain HTML at build time, so content is readable without JavaScript.
const render = (build) => ({
  name: 'render-pages',
  transformIndexHtml: {
    order: 'pre',
    handler(html, { path }) {
      const t = path.includes('en') ? en : fr;
      if (path.startsWith('/cv/')) return html.replace('<!--body-->', () => cv(t, process.env.CV_PHONE));
      const csp = build ? `<meta http-equiv="Content-Security-Policy" content="${CSP}">` : '';
      return html.replace('<!--head-->', () => csp + head(t)).replace('<!--body-->', () => page(t));
    },
  },
});

export default defineConfig(({ command, mode }) => ({
  plugins: [render(command === 'build')],
  build: { assetsInlineLimit: 0, rollupOptions: { input: mode === 'cv' ? ['cv/fr.html', 'cv/en.html'] : ['index.html', 'en/index.html'] } },
}));
