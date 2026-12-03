import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function devHtmlTokens() {
  return {
    name: 'dev-html-tokens',
    apply: 'serve',
    transformIndexHtml(html) {
      return html
        .replaceAll('__PAGE_TITLE__', 'TJ Bredemeyer')
        .replaceAll('__PAGE_HEAD__', '')
        .replaceAll('__APP_HTML__', '');
    },
  };
}

export default defineConfig({
  plugins: [react(), devHtmlTokens()],
  build: {
    outDir: 'dist',
  },
});
