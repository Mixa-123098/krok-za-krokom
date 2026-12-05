import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

/**
 * @id-sk/react 3.2 má v style.css 16 písiem Source Sans 3 ako TTF v base64 (6,5 MB)
 * a to isté CSS ešte raz vkladá z JavaScriptu. Pri zostavení odstránime vkladanie
 * z JS (CSS importujeme samostatne) aj vložené písma (načítavame ich z Google Fonts).
 */
function idskSlim(): Plugin {
  const injectedCss = /\(function\(\)\{try\{if\(typeof document<`u`\)\{var e=document\.createElement\(`style`\);[\s\S]*?vite-plugin-css-injected-by-js`,e\)\}\}\)\(\);/
  const embeddedFonts = /@font-face\{[^}]*url\(data:font\/ttf;base64,[^)]*\)[^}]*\}/g
  return {
    name: 'idsk-slim',
    enforce: 'pre',
    transform(code, id) {
      if (id.includes('@id-sk/react/dist/index.es.js')) return { code: code.replace(injectedCss, ''), map: null }
      if (id.includes('@id-sk/react/dist/style.css')) return { code: code.replace(embeddedFonts, ''), map: null }
      return null
    },
  }
}

export default defineConfig({
  // GitHub Pages servíruje web v podpriečinku /nazov-repozitara/; lokálne a inde je to koreň.
  base: process.env.BASE_PATH ?? '/',
  plugins: [idskSlim(), react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        // Knižnice v samostatných súboroch: menšie časti a prehliadač ich má v cache aj po zmene aplikácie.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
            { name: 'id-sk', test: /node_modules[\\/](@id-sk|radix-ui|@radix-ui)[\\/]/ },
          ],
        },
      },
    },
  },
})
