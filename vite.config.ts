import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.skel'],
  base: '/Spine-Viewer-Web/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
