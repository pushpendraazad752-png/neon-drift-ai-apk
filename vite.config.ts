import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './', // Patched for Android APK WebView
  plugins: [react()],
});
