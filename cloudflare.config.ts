import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'adem-slate-preview',
    compatibilityDate: '2026-12-22',
  },
});
