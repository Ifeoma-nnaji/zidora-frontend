// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import tailwindcss from '@tailwindcss/vite';

// export default defineConfig({
//   plugins: [
//     react(),
//     tailwindcss()
//   ],

//   server: {
//     proxy: {
//       '/api': {
//  //       target: 'http://localhost:4000'
//       },
//       '/images': {
//  //       target: 'http://localhost:4000'
//       }
//     }
//   }
// });

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],

  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000'
      }
    }
  }
});