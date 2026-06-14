import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/IBM_React_Learning_React",  
  plugins: [react()],
})
