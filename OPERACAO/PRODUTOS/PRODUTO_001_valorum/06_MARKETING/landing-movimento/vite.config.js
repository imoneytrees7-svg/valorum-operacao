import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Protótipo local. Não é o site no ar e não tem configuração de publicação.
export default defineConfig({ plugins: [react()], base: './' });
