import { defineConfig } from 'vite';

// Två sidor: startsidan (index.html) och själva appen (app.html)
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        app: 'app.html',
      },
    },
  },
});
