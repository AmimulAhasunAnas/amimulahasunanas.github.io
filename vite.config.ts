import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {blaVitePlugin} from 'bla-agents/bundler';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

/* Preload the two fonts first paint needs (display + body latin woff2)
   so the browser fetches them in parallel with the JS instead of after
   CSS parsing. Asset names are hashed, so resolve them from the bundle. */
function fontPreloadPlugin(): Plugin {
  return {
    name: 'font-preload',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return [];
        const wanted = [/oswald-latin-600-normal.*\.woff2$/, /inter-latin-400-normal.*\.woff2$/];
        return Object.keys(ctx.bundle)
          .filter((name) => wanted.some((re) => re.test(name)))
          .map((name) => ({
            tag: 'link',
            attrs: {rel: 'preload', as: 'font', type: 'font/woff2', href: `/${name}`, crossorigin: true},
            injectTo: 'head' as const,
          }));
      },
    },
  };
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      fontPreloadPlugin(),
      // BLA (Blind LLM Agents): plants decoy code and honey source maps in
      // the shipped bundle so AI reverse-engineering agents burn tokens on
      // fakes. failBuildOnError keeps a bad chunk from shipping unprotected.
      blaVitePlugin({
        intensity: 'balanced',
        honeySourceMap: true,
        failBuildOnError: true,
        // Vendor chunks are public libraries (React, Motion): hardening
        // them protects nothing and only adds decoy weight, so they ship
        // clean and stay cacheable across deploys.
        exclude: /(^|\/)(react|motion)-[^/]+\.js$/i,
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          // Vendor split: react/motion change rarely, so browsers keep
          // them cached across deploys while app code updates.
          manualChunks(id: string) {
            if (!id.includes('node_modules')) return undefined;
            if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react';
            if (/node_modules\/(motion|framer-motion)\//.test(id)) return 'motion';
            return undefined;
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
