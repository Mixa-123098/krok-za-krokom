# Krok za krokom

Sprievodca pre zahraničných študentov, ktorí na Slovensku riešia úradné situácie okolo pobytu.
Implementovaný prototyp (3. odovzdávka predmetu UX): React 19, Vite, dizajnový systém [ID-SK 3](https://idsk.gov.sk) (`@id-sk/react`).
Rozloženie obrazoviek vychádza z môjho SDS prototypu, ktorý testovalo 6–7 ľudí; vizuálny jazyk je ID-SK 3.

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
Úpravy zo správy obsahu, správy z podpory a účty sa ukladajú len v prehliadači (`localStorage`).
Pôvodný stav obnovíte vymazaním údajov stránky v prehliadači.

### Správa obsahu

Odkaz „Správa obsahu“ je v pätičke, adresa http://localhost:5173/admin.
Každá úloha vidí len svoju časť, administrátor vidí všetko. Ukážkové účty majú heslo `krokzakrokom`:

| Účet | Úloha | Čo vidí |
| --- | --- | --- |
| admin@krokzakrokom.sk | Administrátor | Všetky časti a navyše Účty: potvrdenie žiadostí, úprava, zablokovanie a odstránenie účtov, nový účet |
| autor@krokzakrokom.sk | Autor obsahu | Postupy: úprava lehoty, krokov, inštitúcie a dokladov |
| kontrolor@krokzakrokom.sk | Kontrolór správnosti a aktuálnosti | Kontrola: overenie postupov alebo poznámka „Treba aktualizovať“ |
| podpora@krokzakrokom.sk | Podpora | Správy, ktoré študenti poslali cez formulár podpory |

O účet sa dá požiadať cez registráciu; prihlásiť sa dá až po potvrdení administrátorom. Heslo sa ukladá ako odtlačok SHA-256, nie ako text.

### Štruktúra kódu

```
src/
  app/        vstupný bod, smerovanie, hlavička, pätička, globálne štýly
  features/   funkcie aplikácie: home, search, themes, situation, chat, support, admin
              (každá má komponenty, vlastné SCSS a verejný index.ts)
  shared/     spoločné komponenty, ktoré ID-SK nemá (Dialog, ErrorSummary, Hint, Notice, Page, PasswordInput, Tag),
              jazyky (i18n), tmavý režim a zlomy rozloženia
  data/       simulované dáta: situácie, témy, obsah postupov, odkazy, úložisko obsahu a účtov,
              preklady obsahu (translations/en.ts, uk.ts)
```

Texty rozhrania má každá funkcia vo vlastnom súbore `texts.ts` (slovensky, anglicky, ukrajinsky); TypeScript kontroluje, že žiadny preklad nechýba.

Pravidlá závislostí kontroluje ESLint (`eslint.config.js`): `app` môže importovať všetko, ale `app` neimportuje nikto; funkcia importuje inú funkciu len cez jej `index.ts`; `shared` a `data` nezávisia od funkcií.

Knižnice: `@id-sk/react` (komponenty ID-SK), `lucide-react` (ikony, rovnaké ako v ID-SK), `react-router-dom` (smerovanie) a `radix-ui`.
`radix-ui` je použitý len na nápovedy pri ukázaní myšou: Tooltip v ID-SK je iba ikona „i“ a nedá sa ním obaliť tlačidlo. Na Radixe je postavený aj samotný ID-SK, nápovedy majú vzhľad tooltipu ID-SK.

## Videoprezentácia

<!-- TODO: doplniť odkaz na video (YouTube, Unlisted, najviac 3 minúty) -->
**Odkaz:** _doplním_

Video ukazuje hlavný scenár (strata dokladu o pobyte), neštandardný scenár (vyhľadávanie bez výsledku → chatbot → podpora) a responzivitu.

## Scenáre v prototype

**Hlavný scenár:** Úvod → vyhľadanie „strata dokladu“ → návrh „Strata dokladu o pobyte“ → Výsledky → stránka situácie (lehota, postup, inštitúcia, potrebné doklady so zaškrtávaním, objednanie termínu).

**Neštandardný scenár:** vyhľadanie „stratená karta s fotkou“ → „Nič sme nenašli“ → chatbot ukáže fotku dokladu a spýta sa „Vyzerá váš stratený doklad takto?“ → Áno: navrhnutá situácia; dvakrát Nie: formulár podpory s kontrolou chýb a potvrdením odoslania.

**Ďalej v prototype:**
- Sedem postupov: Strata dokladu o pobyte, Predĺženie pobytu, Lekár bez poistenia a Prerušenie štúdia (zo SDS prototypu); Strata cestovného pasu, Strata karty poistenca a Poškodenie dokladu o pobyte (z výskumu zdrojov, pozri FigJam).
- Správa obsahu pre autorov, kontrolórov a podporu (pozri vyššie).
- Ovládanie len klávesnicou (oba scenáre aj správa obsahu) a nápovedy pri ukázaní myšou alebo pri fokuse.
- Tri jazyky: slovenčina, angličtina, ukrajinčina (prepínač v hlavičke). Preložené je rozhranie aj obsah všetkých postupov; vyhľadávanie nájde postup aj podľa slovenského názvu.
- Tmavý režim (tlačidlo s mesiacom v hlavičke); bez vlastnej voľby sa riadi nastavením systému.

Obmedzenia jazykov: správa obsahu je len po slovensky a úpravy z nej sa prejavia len v slovenskej verzii. Počítadlo znakov v poli „Čo sa stalo?“ (komponent ID-SK) číta čítačka obrazovky vždy po slovensky.

## Reflexia

<!-- KONCEPT: prepísať vlastnými slovami a overiť fakty -->

**Najdôležitejšie zmeny oproti digitálnemu prototypu.**
Rozloženie zostalo podľa SDS prototypu, vizuálny jazyk je dôsledne ID-SK 3.
Postup situácie je jedna dlhá stránka s pevným bočným menu, ktoré zvýrazňuje aktuálnu sekciu.
Lehota má farbu podľa naliehavosti, stav dokladov hovorí „Treba doniesť“ namiesto „Ešte chýba“ a chatbot hneď ukazuje fotku dokladu.
Pribudlo horné menu tém, omrvinky, logo vedúce na úvod, tri nové postupy a správa obsahu.

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne.**
Rozdelenie postupu situácie na viac častí: v 1. testovaní účastníci strácali prehľad, kde sa nachádzajú, a nevedeli sa vrátiť.
Preto je postup jedna stránka, kde je všetko pod sebou a bočné menu ukazuje, kde práve sú.

**Ktorý problém zostal nevyriešený.**
Chatbot je len simulácia: rozpozná niekoľko kľúčových slov (doklad, pobyt, lekár), skutočné porozumenie voľnému textu sa neoverilo.
Tri nové postupy vychádzajú len zo zdrojov; na cudzineckej polícii ani so študentmi neboli overené (v správe obsahu majú stav „Čaká na kontrolu“).
Anglický a ukrajinský preklad pripravila AI; rodení hovoriaci ho nekontrolovali. Úpravy zo správy obsahu sa do prekladov neprenášajú.

**Čo by som testoval alebo zmenil v ďalšej iterácii.**
Druhé testovanie so zahraničnými študentmi priamo na mobile: či nájdu adresu oddelenia a otváracie hodiny a či rozumejú zoznamu „Pripravené / Treba doniesť“.
Overiť, či fotka dokladu v chate pomáha aj pri iných dokladoch (pas, karta poistenca).
Overiť na cudzineckej polícii, či sa na ohlásenie straty pasu objednáva termín a aký je poplatok za nový doklad o pobyte.
Porovnať so študentmi, či anglická alebo ukrajinská verzia skracuje čas na nájdenie postupu, a dať preklady skontrolovať rodeným hovoriacim.

## Deklarácia použitia generatívnej AI

Podľa [pravidiel predmetu](https://kurzy.kpi.fei.tuke.sk/ux/ai.html).

- **Použitie AI:** Áno
- **Nástroje:** Figma Make, Claude (claude.ai), Claude Code
- **Účely:** Figma Make: vytvorenie východiskovej štruktúry React projektu, komponentov a ich variantov. Claude: návrhy textov rozhrania a promptu pre Figma Make. Claude Code: úpravy zdrojového kódu po exporte (upratanie, štruktúra podľa funkcií, rozloženie podľa SDS prototypu, responzivita, prístupnosť, zmenšenie zostavy), vyhľadanie zdrojov pre tri chýbajúce postupy, správa obsahu, nápovedy, preklad rozhrania a obsahu do angličtiny a ukrajinčiny, tmavý režim, automatická kontrola scenárov a prístupnosti, prenos obrazoviek, komponentov a paliet farieb do Figma Design, obrázky a dokumentácia vo FigJame, plán druhého testovania (úlohy, protokol, tabuľky), scenár videa, koncept tohto README.
- **Kritické posúdenie:** Rozloženie obrazoviek, ktoré vygenerovala AI („Finálny dizajn (ID-SK 3)“ vo Figma Design), som nepoužil: líšilo sa od môjho SDS prototypu, ktorý testovalo 6–7 ľudí. Rozloženie je podľa SDS, z ID-SK je len vizuálny jazyk. Návrh AI rozdeliť kód do priečinkov `src/components` a `src/pages` som tiež nepoužil, pretože kód rozdelený podľa funkcií (vyhľadávanie, situácia, chat, podpora) sa ľahšie udržiava. Fakty z výskumu, ktorý pripravila AI (lehoty, doklady), som porovnal so zdrojmi uvedenými vo FigJame; čo sa overiť nedalo, je v prototype označené ako „Čaká na kontrolu“.

## Nepovinné podklady

- FigJam, sekcia Odovzdávka 3: https://www.figma.com/board/sk3Iz9FNhZ2IPclQK6Rg7S?node-id=451-6508
  - obrázky implementovaného prototypu po scenároch (desktop 1280 px, mobil 393 px), správa obsahu, tmavý režim a jazyky,
  - dokumentácia dizajnového systému: použité komponenty ID-SK, vlastné komponenty, farby, typografia, rozmery,
  - implementácia ďalších scenárov: PP04 predĺženie pobytu, PP05 lekár bez poistenia, PP06 prerušenie štúdia, PP07 chatbot nepomohol, PP08 malý chatbot, PP09 nápoveda pri vyhľadávaní,
  - nové scenáre PP12–PP19 pre funkcie 3. odovzdávky s obrázkami každého kroku: PP12 jazyky, PP13 tmavý režim, PP14 strata pasu cez tému, PP15 len klávesnica, PP16 autor opraví postup, PP17 kontrolór overí postupy, PP18 podpora odpovie študentovi, PP19 registrácia do správy obsahu,
  - druhé testovanie implementovaného prototypu: príprava, úlohy, protokol, SUS a tabuľka na porovnanie s prvým testovaním,
  - výskum zdrojov pre tri chýbajúce postupy,
  - výskum: ako odlíšiť odkaz Úvod v hornom menu od tém (zdroje, porovnanie variantov, obrázky pred a po).
- Figma Design, strana „Prototyp (React) – 3. odovzdávka“: https://www.figma.com/design/e4Oh68kBmy2NgC1CMEJEo1?node-id=2075-59327
  - obrazovky všetkých scenárov z komponentov ID-SK, premenné pre svetlý a tmavý režim, palety farieb s kontrastom, komponenty s variantmi, texty všetkých nápovied.
- FigJam, celý projekt (výskum, 1. testovanie, rozhodnutia): https://www.figma.com/board/sk3Iz9FNhZ2IPclQK6Rg7S

### Podrobný prehľad zmien

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| --- | --- | --- | --- |
| Rozloženie vygenerované AI sa líšilo od testovaného SDS prototypu | Rozloženie obrazoviek podľa SDS prototypu, vizuálny jazyk ID-SK 3 | SDS prototyp, ktorý testovalo 6–7 ľudí | Implementované |
| Účastníci sa v postupe rozdelenom na časti strácali (#1, #6) | Postup je jedna dlhá stránka s pevným bočným menu, aktívna sekcia sa zvýrazňuje pri posúvaní | 1. používateľské testovanie | Implementované; s používateľmi neoverené |
| Lehota mala rovnakú farbu bez ohľadu na naliehavosť (#6) | Karta lehoty: vysoká červená, stredná oranžová, nízka modrá; ikona „i“ vysvetľuje farbu | 1. používateľské testovanie | Implementované pre všetkých 7 postupov |
| Chatbot sa pýtal len textom, študent nevedel pomenovať doklad (#2) | Chatbot hneď ukáže fotku vzoru dokladu a spýta sa „Vyzerá váš stratený doklad takto?“ | 1. používateľské testovanie | Implementované; s používateľmi neoverené |
| Chýbala orientácia na stránke (#3) | Logo vedie na úvod, horné menu tém, omrvinky | 1. používateľské testovanie | Implementované |
| Formulácia „Ešte chýba“ bola nejasná (#4) | „Treba doniesť“, farba aj ikona | 1. používateľské testovanie | Implementované |
| Nebolo jasné, kedy podpora odpovie (#7) | „Odpovieme vám e-mailom do 2 pracovných dní.“ | 1. používateľské testovanie | Implementované |
| Chýbali postupy Strata cestovného pasu, Strata karty poistenca, Poškodenie dokladu o pobyte | Tri nové postupy podľa zdrojov (zákon č. 404/2011 Z. z. § 73 a § 111, zákon č. 580/2004 Z. z. § 22, FAQ cudzineckej polície, stránky poisťovní) | Výskum zdrojov, sekcia Odovzdávka 3 vo FigJame | Implementované; na cudzineckej polícii neoverené |
| Zdroje z 1. odovzdávky uvádzali rôzne lehoty (3, 5 alebo 10 pracovných dní) | Lehota 5 pracovných dní pri strate pasu, strate aj poškodení dokladu | Zákon č. 404/2011 Z. z., § 111 ods. 1, znenie účinné od 1. 10. 2026 | Overené v texte zákona |
| Obsah postupov sa nedal upraviť bez programátora a nikto nekontroloval jeho aktuálnosť | Správa obsahu: úprava postupov, kontrola správnosti a aktuálnosti, správy z podpory; každá úloha vidí len svoju časť | Návrh rozšírenia prototypu | Implementované, údaje len v prehliadači |
| Odkazy nevyzerali ako odkazy | Odkazy podčiarknuté vo farbe odkazu ID-SK, aj v omrvinkách | Kontrola prototypu | Implementované |
| Ikony bez textu nemali vysvetlenie | Nápovedy pri ukázaní myšou (po 700 ms) aj pri fokuse klávesnicou, Esc ich zavrie | [NN/g: Tooltip Guidelines](https://www.nngroup.com/articles/tooltip-guidelines/), dizajnové systémy (300–750 ms) | Overené v prehliadači myšou aj klávesnicou |
| Po „Áno“ v chate nápoveda tlačidla „Otvoriť postup“ zakryla názov navrhnutej situácie, aj keď študent klikal myšou | Nápoveda sa pri fokuse ukáže len pri ovládaní klávesnicou; v navrhnutej situácii je pod tlačidlami | Záverečná kontrola prototypu | Overené v prehliadači myšou aj klávesnicou |
| Sprievodca pre zahraničných študentov bol len v slovenčine; prepínač jazyka nefungoval | Slovenčina, angličtina, ukrajinčina pre rozhranie aj obsah postupov; atribút `lang` stránky sa mení s jazykom | Cieľová skupina: zahraniční študenti | Overené v prehliadači a axe-core vo všetkých troch jazykoch; preklad rodenými hovoriacimi neoverený |
| Tlačidlo tmavého režimu nefungovalo | Tmavá paleta z odtieňov ID-SK, kontrast textu aspoň 4,5 : 1 | WCAG 2.2 (1.4.3) | Overené axe-core vo svetlom aj tmavom režime |
| Úvod v hornom menu vyzeral ako jedna z tém; tmavá farba textu, ktorú som skúsil najprv, vybočovala z menu ID-SK | Úvod má rovnakú modrú ako témy, ikonu domčeka a za ním zvislý oddeľovač; na mobile domček pri odkaze Úvod | NN/g (odkaz Domov, ikony), WCAG 2.2 (1.4.1), ID-SK 3; výskum vo FigJame | Bez nálezov axe-core (svetlý aj tmavý režim, 1280, 900 a 393 px); v 2. testovaní sledovať návrat na úvod |
| Nadpis stránky témy mal takmer rovnakú veľkosť ako názvy situácií; obsah bol nízko a nadpis pôsobil pritlačený k hlavičke s tieňom | Nadpis témy Headline L; úvod vo vizuálnom strede; na vnútorných stránkach (témy, výsledky, prihlásenie, registrácia) je nadpis vždy na tej istej línii, 7 % výšky okna pod hlavičkou (aspoň 60 px), takže pri prepínaní tém neskáče | Vizuálna hierarchia, rovnaké pravidlo ako na úvode | Overené v prehliadači (1920, 1280 a 393 px), preklopené do Figma Design |
| Nápoveda pri „Uložiť poznámku“ sľubovala, že autor uvidí poznámku kontrolóra, ale editor postupu ju neukazoval | Nad formulárom postupu so stavom „Treba aktualizovať“ je poznámka „Kontrolór žiada opraviť“ | Prechod novým scenárom PP16 (autor opraví postup) | Overené automatickým prechodom scenárov PP12–PP19 v prehliadači |
| Pätička bola jeden dlhý riadok; neskôr stĺpce s nadpismi pútali viac pozornosti než ich obsah (1–2 odkazy v stĺpci); text nad tlačidlom chatbota mal rušivý podklad a na mobile chýbal | Základná päta ID-SK: svetlosivé pozadie, tenká čiara, odkazy v jednom riadku, pod nimi riadok o stránke; chatbot je len tlačidlo s textom „Opýtajte sa chatbota“ a jemným tieňom, vždy v pravom dolnom rohu, a druhýkrát ako odkaz v pätičke | [ID-SK Päta](https://idsk.gov.sk/komponenty/pata) (stĺpce s nadpismi až pri 2–6 odkazoch), [NN/g Footers](https://www.nngroup.com/articles/footers/), [NN/g Chat UX](https://www.nngroup.com/articles/chat-ux/), [MITRE Chatbot Accessibility Playbook](https://mitre.github.io/chatbot-accessibility-playbook/docs/4_4_2.html) | Overené v prehliadači (1920, 1280, 1100 a 393 px), tlačidlo neprekrýva pätičku, axe bez chýb |
| Na mobile boli Späť a Úvod v horných rohoch, mimo dosahu palca pri ovládaní jednou rukou; plávajúce tlačidlo chatbota zakrývalo text | Spodná lišta na mobile: Späť, Úvod a Chatbot, ikona vždy s textom, vždy na rovnakom mieste (na úvode je Späť neaktívne); hore zostáva len logo, plávajúce tlačidlo na mobile nie je | [Hoober: How Do Users Really Hold Mobile Devices?](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php), [NN/g: Mobile Navigation Patterns](https://www.nngroup.com/articles/mobile-navigation-patterns/) | Overené v prehliadači (393 px, svetlý aj tmavý režim), axe bez chýb; používateľsky zatiaľ netestované |
| Ktokoľvek si mohol vytvoriť účet, sám si vybrať úlohu a hneď meniť obsah webu | Úloha Administrátor s prístupom ku všetkému; žiadosť z registrácie čaká na potvrdenie a administrátor pred potvrdením môže zmeniť úlohu; každý účet môže upraviť (meno, e-mail, úloha, nové heslo), zablokovať alebo po potvrdení odstrániť a vie vytvoriť nový účet | Kontrola prototypu | Overené v prehliadači (1280 a 393 px), axe bez chýb |
| V chate sa pri dlhšom rozhovore posúvalo preč aj pole na písanie | Posúvajú sa len správy, pole na písanie je vždy dole v okne | Kontrola prototypu | Overené v prehliadači (1280 a 393 px) |
| Export z Figma Make nepoužíval dizajnový systém dôsledne | Komponenty ID-SK, vlastné komponenty len tam, kde ich ID-SK nemá, na tokenoch ID-SK | ID-SK 3 | Porovnané so snímkami (1280 a 393 px) |
| Písmo Source Sans 3 sa v exporte nenačítalo | Písmo sa načítava v `index.html` | Implementácia | Overené v prehliadači |
| Zostava mala 7 MB JS a 7 MB CSS (písma v base64 vložené dvakrát) | Plugin `idsk-slim` vo `vite.config.ts`, bez vlastného Tailwindu; JS rozdelený na časti: aplikácia 95 kB, React 258 kB, ID-SK 216 kB, správa obsahu 33 kB (načíta sa až pri otvorení), CSS spolu 248 kB | Implementácia | Overené zostavením bez upozornení |
| Prístupnosť | Odkaz „Preskočiť na obsah“, fokus po zmene stránky, súhrn chýb s fokusom, ovládanie návrhov vyhľadávania šípkami, fokus v chate na možnostiach odpovede | Kontrola axe-core (WCAG 2.2 AA) a klávesnicou | Bez nálezov axe-core na všetkých stránkach (1280, 768 a 393 px; svetlý aj tmavý režim; slovensky, anglicky aj ukrajinsky) vrátane správy obsahu; oba scenáre prejdené len klávesnicou |
