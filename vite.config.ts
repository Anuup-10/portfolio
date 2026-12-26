import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv, type Plugin } from 'vite';

const DEFAULT_SITE_URL = 'https://anuup-10.github.io/portfolio/';

/**
 * Adds a Content-Security-Policy meta tag to the production HTML only.
 * (Vite's dev server injects inline HMR scripts, so the policy is applied at build time.)
 * Also rewrites canonical / social URLs when VITE_SITE_URL is set (for example a custom domain).
 */
function contentSecurityPolicy(siteUrl: string): Plugin {
  return {
    name: 'anup-exe-csp',
    apply: 'build',
    transformIndexHtml(html) {
      const policy = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https:",
        "form-action 'self' https:",
        "base-uri 'self'",
        "object-src 'none'",
      ].join('; ');
      const withPolicy = html.replace(
        '<!--CSP-->',
        `<meta http-equiv="Content-Security-Policy" content="${policy}" />`,
      );
      return siteUrl === DEFAULT_SITE_URL
        ? withPolicy
        : withPolicy.replaceAll(DEFAULT_SITE_URL, siteUrl);
    },
  };
}

// BASE_PATH is set to "/portfolio/" by the GitHub Pages workflow.
// Locally it defaults to "/" so `npm run dev` and `npm run preview` work at the root.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const basePath = env.BASE_PATH || '/';
  const rawSiteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).trim();
  const siteUrl = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`;

  return {
    base: basePath,
    plugins: [react(), tailwindcss(), contentSecurityPolicy(siteUrl)],
    build: {
      target: 'es2022',
      sourcemap: false,
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      css: false,
      include: ['src/**/*.test.{ts,tsx}'],
    },
  };
});
