import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/module-21-react-summary/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
});
