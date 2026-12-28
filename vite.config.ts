import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({plugins:[react()],base:'/perceptron-playground/',build:{rollupOptions:{output:{manualChunks:{'react-vendor':['react','react-dom','react-router-dom'],'math-vendor':['katex'],'chart-vendor':['chart.js']}}}}})
