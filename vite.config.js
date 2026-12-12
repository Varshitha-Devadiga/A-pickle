import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Keep base path '/ambate-uppinakai/' for GitHub Pages deployment
export default defineConfig({
  plugins: [react()],
  base: '/ambate-uppinakai/',
});
