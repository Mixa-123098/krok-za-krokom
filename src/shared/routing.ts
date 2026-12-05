/**
 * Web môže bežať v podpriečinku (GitHub Pages: /nazov-repozitara/). Router to rieši sám,
 * obyčajné odkazy <a href> (komponenty ID-SK, nové okno) dostanú cestu s týmto prefixom.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Cesta v aplikácii → adresa pre href, napríklad '/admin' → '/krok-za-krokom/admin'. */
export const withBase = (path: string) => base + path

/** Adresa z prehliadača → cesta v aplikácii pre router. */
export const stripBase = (pathname: string) =>
  base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname
