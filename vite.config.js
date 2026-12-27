import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({base:'./',build:{rollupOptions:{input:{viewer:resolve(import.meta.dirname,'index.html'),handbook:resolve(import.meta.dirname,'docs.html'),lab:resolve(import.meta.dirname,'lab.html')}}}});
