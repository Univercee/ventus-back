import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import path from 'path'
 
export default defineConfig({
    esbuild: {
      jsxFactory: 'h',
      jsxFragment: 'Fragment',
    },
    plugins: [
        laravel(['resources/js/index.jsx', 'resources/css/index.scss']),
        react(),
    ],
    resolve: {
        alias: {
          '~bootstrap': path.resolve(__dirname, 'node_modules/bootstrap'),
          '~fonts': path.resolve(__dirname, 'resources/fonts'),
          '~styles': path.resolve(__dirname, 'resources/css'),
          '@layout': path.resolve(__dirname, 'resources/js/pages/_layout'),
          '@components': path.resolve(__dirname, 'resources/js/components'),
          '@data': path.resolve(__dirname, 'resources/data'),
          '@pages': path.resolve(__dirname, 'resources/js/pages'),
          '@libs': path.resolve(__dirname, 'resources/js/libs'),
          '@': path.resolve(__dirname, 'resources/js/src'),
        }
    },
    css: {
        preprocessorOptions: {
          scss: {
            additionalData: '@import "~styles/index.scss";',
          }
        }
    },
});