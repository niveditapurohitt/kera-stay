import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// one self-contained index.html with the GLBs embedded (for sharing a preview link)
export default defineConfig({ plugins: [react(), viteSingleFile()], build: { outDir: 'dist-preview', assetsInlineLimit: 100000000 } })
