import { defineConfig } from 'vite';

// Cấu hình đóng gói ứng dụng tĩnh chạy được ở mọi đường dẫn thư mục
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
