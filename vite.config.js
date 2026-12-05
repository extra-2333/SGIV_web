import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración de Vite: habilita JSX/React y define el entorno de pruebas (Vitest).
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'node',
  },
});
