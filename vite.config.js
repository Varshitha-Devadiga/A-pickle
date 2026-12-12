import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Keep base path '/A-pickle/' for GitHub Pages deployment
export default defineConfig({
  plugins: [react()],
  base: '/A-pickle/',
});
