import { defineConfig, mergeConfig } from 'vite';
import base from './vite.config';

/** Build de prévia em arquivo único: imagens, CSS e JS embutidos, sem code-splitting. */
export default mergeConfig(
  base,
  defineConfig({
    base: './',
    define: { 'import.meta.env.VITE_ROUTER': JSON.stringify('memory') },
    build: {
      outDir: 'dist-artifact',
      assetsInlineLimit: 1024 * 1024,
      cssCodeSplit: false,
      modulePreload: false,
      rollupOptions: { output: { inlineDynamicImports: true } },
    },
  }),
);
