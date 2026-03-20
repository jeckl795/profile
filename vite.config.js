import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  root: 'project',
  plugins: [vue(), viteSingleFile()],
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsInlineLimit: Infinity,
  },
})
