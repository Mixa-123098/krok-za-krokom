# Krok za krokom

Sprievodca pre zahraničných študentov, ktorí na Slovensku riešia úradné situácie okolo pobytu.
Implementovaný prototyp (3. odovzdávka predmetu UX): React 19, Vite, dizajnový systém [ID-SK 3](https://idsk.gov.sk) (`@id-sk/react`).

## Inštalácia a spustenie

Potrebné: [Node.js](https://nodejs.org) 22 alebo novší (obsahuje npm).

```bash
npm install
npm run dev
```

Prototyp sa otvorí na adrese http://localhost:5173.

Ďalšie príkazy:

| Príkaz | Čo robí |
| --- | --- |
| `npm run build` | kontrola typov (TypeScript), kontrola závislostí modulov (ESLint) a zostavenie do priečinka `dist` |
| `npm run preview` | spustí zostavenú verziu z `dist` |
| `npm run lint` | len kontrola ESLint |

Prototyp pracuje so simulovanými lokálnymi dátami, server ani databázu nepotrebuje.

### Štruktúra kódu

```
src/
  app/        vstupný bod, smerovanie, hlavička, pätička, globálne štýly
  features/   funkcie aplikácie: home, search, themes, situation, chat, support
              (každá má komponenty, vlastné SCSS a verejný index.ts)
  shared/     spoločné komponenty, ktoré ID-SK nemá (Dialog, ErrorSummary, Notice, Page) a zlomy rozloženia
  data/       simulované dáta: situácie, témy, obsah postupu, odkazy
```

Pravidlá závislostí kontroluje ESLint (`eslint.config.js`): `app` môže importovať všetko, ale `app` neimportuje nikto; funkcia importuje inú funkciu len cez jej `index.ts`; `shared` a `data` nezávisia od funkcií.

## Videoprezentácia

<!-- TODO: doplniť odkaz na video (YouTube, Unlisted, najviac 3 minúty) -->
**Odkaz:** _doplním_

Video ukazuje hlavný scenár (strata dokladu o pobyte), neštandardný scenár (vyhľadávanie bez výsledku → chatbot → podpora) a responzivitu.

## Scenáre v prototype

**Hlavný scenár:** Úvod → vyhľadanie „strata dokladu“ → návrh „Strata dokladu o pobyte“ → Výsledky → stránka situácie (lehota, postup, inštitúcia, potrebné doklady so zaškrtávaním, objednanie termínu).

**Neštandardný scenár:** vyhľadanie „stratená karta s fotkou“ → „Nič sme nenašli“ → chatbot ukáže fotku dokladu a spýta sa „Vyzerá váš stratený doklad takto?“ → Áno: navrhnutá situácia; dvakrát Nie: formulár podpory s kontrolou chýb a potvrdením odoslania.

## Reflexia

<!-- KONCEPT: prepísať vlastnými slovami a overiť fakty -->

**Najdôležitejšie zmeny oproti digitálnemu prototypu.**
Namiesto vlastného vzhľadu prototyp dôsledne používa dizajnový systém ID-SK 3.
Postup situácie je jedna dlhá stránka s pevným bočným menu, ktoré zvýrazňuje aktuálnu sekciu.
Lehota má farbu podľa naliehavosti, stav dokladov hovorí „Treba doniesť“ namiesto „Ešte chýba“ a chatbot hneď ukazuje fotku dokladu.
Pribudlo horné menu tém, omrvinky a logo vedúce na úvod.

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne.**
Rozdelenie postupu situácie na viac častí: v 1. testovaní účastníci strácali prehľad, kde sa nachádzajú, a nevedeli sa vrátiť.
Preto je postup jedna stránka, kde je všetko pod sebou a bočné menu ukazuje, kde práve sú.

**Ktorý problém zostal nevyriešený.**
Chatbot je len simulácia: na každú správu odpovie tou istou otázkou o doklade o pobyte, takže skutočné porozumenie voľnému textu sa neoverilo.
Prepínač jazyka nefunguje, hoci sprievodca je určený zahraničným študentom a je len v slovenčine.
Úplný postup existuje len pre jednu situáciu, ostatné ukazujú „Tento postup ešte pripravujeme.“

**Čo by som testoval alebo zmenil v ďalšej iterácii.**
Druhé testovanie so zahraničnými študentmi priamo na mobile: či nájdu adresu oddelenia a otváracie hodiny a či rozumejú zoznamu „Pripravené / Treba doniesť“.
Overiť, či fotka dokladu v chate pomáha aj pri iných dokladoch (pas, karta poistenca).
Pridať anglickú verziu a porovnať, či skracuje čas na nájdenie postupu.

## Deklarácia použitia generatívnej AI

Podľa [pravidiel predmetu](https://kurzy.kpi.fei.tuke.sk/ux/ai.html).

- **Použitie AI:** Áno
- **Nástroje:** Figma Make, Claude (claude.ai), Claude Code
- **Účely:** Figma Make: vytvorenie východiskovej štruktúry React projektu, komponentov a ich variantov. Claude: návrhy textov rozhrania a promptu pre Figma Make. Claude Code: úpravy zdrojového kódu po exporte (upratanie, štruktúra podľa funkcií, komponenty podľa finálneho dizajnu, responzivita, prístupnosť, zmenšenie zostavy), automatická kontrola scenárov a prístupnosti, koncept tohto README.
- **Kritické posúdenie:** Návrh AI rozdeliť kód do priečinkov `src/components` a `src/pages` som nepoužil, pretože zadanie vyžaduje len modulárnu štruktúru a kód rozdelený podľa funkcií (vyhľadávanie, situácia, chat, podpora) sa ľahšie udržiava. Export z Figma Make som neprevzal bez úprav: vyhľadávacie pole v tvare pilulky, názov chatbota „Pomocník Alex“ a vlastné štýly mimo ID-SK som nahradil podľa finálneho dizajnu, ktorý vychádza z 1. používateľského testovania.

## Nepovinné podklady

- FigJam (výskum, testovanie, rozhodnutia): https://www.figma.com/board/sk3Iz9FNhZ2IPclQK6Rg7S
- Figma Design (komponenty ID-SK a finálny dizajn): https://www.figma.com/design/e4Oh68kBmy2NgC1CMEJEo1

### Podrobný prehľad zmien

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| --- | --- | --- | --- |
| Účastníci sa v postupe rozdelenom na časti strácali (#1, #6) | Postup je jedna dlhá stránka s pevným bočným menu, aktívna sekcia sa zvýrazňuje pri posúvaní | 1. používateľské testovanie | Implementované; s používateľmi neoverené |
| Lehota mala rovnakú farbu bez ohľadu na naliehavosť (#6) | Karta lehoty: vysoká červená, stredná oranžová, nízka modrá | 1. používateľské testovanie | Implementované pre stratu dokladu (oranžová) |
| Chatbot sa pýtal len textom, študent nevedel pomenovať doklad (#2) | Chatbot hneď ukáže fotku vzoru dokladu a spýta sa „Vyzerá váš stratený doklad takto?“ | 1. používateľské testovanie | Implementované; s používateľmi neoverené |
| Chýbala orientácia na stránke (#3) | Logo vedie na úvod, horné menu tém, omrvinky | 1. používateľské testovanie | Implementované |
| Formulácia „Ešte chýba“ bola nejasná (#4) | „Treba doniesť“, farba aj ikona | 1. používateľské testovanie | Implementované |
| Nebolo jasné, kedy podpora odpovie (#7) | „Odpovieme vám e-mailom do 2 pracovných dní.“ | 1. používateľské testovanie | Implementované |
| Export z Figma Make nepoužíval dizajnový systém dôsledne | Komponenty ID-SK, vlastné komponenty len tam, kde ich ID-SK nemá, na tokenoch ID-SK | Finálny dizajn vo Figma Design | Porovnané so snímkami návrhu (1280 a 393 px) |
| Písmo Source Sans 3 sa v exporte nenačítalo | Písmo sa načítava v `index.html` | Implementácia | Overené v prehliadači |
| Zostava mala 7 MB JS a 7 MB CSS (písma v base64 vložené dvakrát) | Plugin `idsk-slim` vo `vite.config.ts`, bez vlastného Tailwindu: 453 kB JS a 232 kB CSS | Implementácia | Overené zostavením |
| Prístupnosť | Odkaz „Preskočiť na obsah“, fokus po zmene stránky, súhrn chýb s fokusom, kontrast poznámky v pätičke | Kontrola axe-core (WCAG 2.2 AA) a klávesnicou | Bez nálezov axe-core; oba scenáre prejdené len klávesnicou |
