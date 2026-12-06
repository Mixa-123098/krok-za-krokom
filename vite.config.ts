import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { situations } from './src/data/situations'
import { themes } from './src/data/themes'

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

/**
 * GitHub Pages pozná len súbory: priamy odkaz na /situacia/... by vrátil kód 404 (stránka sa síce
 * vykreslí z 404.html, ale vyhľadávače a náhľady odkazov v aplikáciách ju berú ako chybu).
 * Pri zostavení preto vytvoríme pre každú stránku vlastný index.html s názvom, popisom a značkami
 * Open Graph pre náhľad odkazu. SITE_URL (absolútna adresa webu) treba na og:url a og:image.
 */
function staticRoutes(): Plugin {
  const site = process.env.SITE_URL?.replace(/\/?$/, '/')
  const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const defaultDescription = 'Sprievodca pre zahraničných študentov na Slovensku: lehoty, postupy a doklady pri pobyte, zdraví a štúdiu.'
  const pages = [
    { path: '', title: 'Krok za krokom', description: defaultDescription },
    { path: 'vysledky/', title: 'Výsledky vyhľadávania – Krok za krokom', description: defaultDescription },
    ...themes.map((theme) => ({ path: `tema/${theme.slug}/`, title: `${theme.name} – Krok za krokom`, description: theme.description })),
    ...situations.map((situation) => ({
      path: `${situation.ready ? 'situacia' : 'pripravujeme'}/${situation.slug}/`,
      title: `${situation.title} – Krok za krokom`,
      description: situation.description,
    })),
    { path: 'admin/', title: 'Správa obsahu – Krok za krokom', description: defaultDescription },
  ]
  const withMeta = (html: string, page: (typeof pages)[number]) => {
    const meta = [
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="Krok za krokom" />`,
      `<meta property="og:locale" content="sk_SK" />`,
      `<meta property="og:title" content="${escape(page.title)}" />`,
      `<meta property="og:description" content="${escape(page.description)}" />`,
      ...(site
        ? [
            `<meta property="og:url" content="${site}${page.path}" />`,
            `<meta property="og:image" content="${site}og.png" />`,
            `<meta property="og:image:width" content="1200" />`,
            `<meta property="og:image:height" content="630" />`,
            `<meta property="og:image:alt" content="Krok za krokom – sprievodca pre zahraničných študentov" />`,
            `<meta name="twitter:card" content="summary_large_image" />`,
          ]
        : []),
    ].join('\n    ')
    return html
      .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(page.description)}$2`)
      .replace('</head>', `  ${meta}\n  </head>`)
  }
  return {
    name: 'static-routes',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') return
      const html = String(index.source)
      for (const page of pages) {
        if (page.path === '') index.source = withMeta(html, page)
        else this.emitFile({ type: 'asset', fileName: `${page.path}index.html`, source: withMeta(html, page) })
      }
      // Ostatné cesty (napríklad /admin/ucty) ďalej rieši kópia aplikácie v 404.html.
      this.emitFile({ type: 'asset', fileName: '404.html', source: withMeta(html, pages[0]) })
    },
  }
}

export default defineConfig({
  // GitHub Pages servíruje web v podpriečinku /nazov-repozitara/; lokálne a inde je to koreň.
  base: process.env.BASE_PATH ?? '/',
  plugins: [idskSlim(), react(), staticRoutes()],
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
