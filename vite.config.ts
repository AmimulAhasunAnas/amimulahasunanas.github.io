import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {blaVitePlugin} from 'bla-agents/bundler';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      // BLA (Blind LLM Agents): plants decoy code and honey source maps in
      // the shipped bundle so AI reverse-engineering agents burn tokens on
      // fakes. failBuildOnError keeps a bad chunk from shipping unprotected.
      blaVitePlugin({
        intensity: 'balanced',
        honeySourceMap: true,
        failBuildOnError: true,
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
