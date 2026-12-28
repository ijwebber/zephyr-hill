import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Firebase hosting serves from `build` (see firebase.json)
    outDir: 'build',
  },
});
