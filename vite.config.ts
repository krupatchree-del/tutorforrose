import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
            return 'firebase-vendor';
          }
          if (id.includes('node_modules/react') || id.includes('node_modules/lucide-react')) {
            return 'ui-vendor';
          }
          const packMatch = id.match(/src\/data\/packs\/([a-z0-9]+Pack)\.ts$/i);
          if (packMatch) {
            return `pack-${packMatch[1].toLowerCase()}`;
          }
          return undefined;
        }
      }
    }
  }
});
