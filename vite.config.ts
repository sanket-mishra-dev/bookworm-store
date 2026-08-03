import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/bookworm-store/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': `${import.meta.dirname}/src`,
      '@components': `${import.meta.dirname}/src/components`,
      '@features': `${import.meta.dirname}/src/features`,
      '@pages': `${import.meta.dirname}/src/pages`,
      '@store': `${import.meta.dirname}/src/store`,
      '@theme': `${import.meta.dirname}/src/theme`,
      '@types': `${import.meta.dirname}/src/types`,
      '@utils': `${import.meta.dirname}/src/utils`,
      '@services': `${import.meta.dirname}/src/services`,
      '@hooks': `${import.meta.dirname}/src/hooks`,
      '@layouts': `${import.meta.dirname}/src/layouts`,
      '@assets': `${import.meta.dirname}/src/assets`,
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
