// ============ QUÉ ES ============
// Configuración de Vite (el servidor de desarrollo y el build).
// ============ SE COMUNICA CON ============
// Recibe de: npm run dev / npm run build
// Llama a:   plugin de React
// ============ DÓNDE ESTÁ ============
// plugins: [react()] -> permite usar JSX

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
