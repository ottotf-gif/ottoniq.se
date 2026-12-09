# Ottoniq — DESIGN.md

Den här filen styr hela ottoniq.se. Varje ändring på sajten ska följa den. Ändrar du riktning: ändra här först.

## 1. Syfte

Sajten har två jobb:

1. **Säljverktyg på plats.** Otto visar den på iPad/mobil när han knackar dörr. Den ska kännas som en trailer, inte som en broschyr.
2. **Landningssida för nyfikna.** Folk som klickar "byggd av Ottoniq" på odsmalsburgaren.se eller bestall.odsmalsburgaren.se ska direkt förstå: det här är killen som byggde det, och han går att ringa.

Ett enda mål per besök: **besökaren ringer 070-422 38 87.**

## 2. Hårda regler

- **Inga priser.** Inte i text, FAQ, meta-taggar, strukturerad data eller chattbot. Pris tas i samtalet.
- **Inga formulär.** Inget kontaktformulär, ingen chattbot, ingen demoförfrågan. Bara telefonnummer och "Ring".
- **Ingen e-post synlig** på sajten (förutom integritetspolicyn om den behövs juridiskt).
- **Bara riktiga saker.** Inga påhittade siffror, recensioner eller kunder. Allt som visas är live och går att klicka på.
- **Svenska överallt.** Skriv som Otto pratar: korta meningar, raka ord, ingen byråsvenska ("vi levererar skräddarsydda digitala lösningar" = förbjudet).

## 3. Känsla: cinematisk

Tänk filmtrailer i mörk salong. Svart duk, starkt ljus på det som spelar roll, långsamma rörelser.

- **Mörker som bas**, ljus som fokus. Varje sektion har en sak som "lyser".
- **Stor typografi** som titlar i en film. Få ord per rad.
- **Scener, inte sektioner.** Varje projekt är en scen med nummer (01, 02) som filmkapitel.
- **Långsam rörelse.** Saker glider in, aldrig studsar. Inga snurrande ikoner.
- **Filmkorn** över hela sidan, svagt. Vinjett i kanterna på bilder.

## 4. Färg

| Token | Värde | Används till |
|---|---|---|
| `ink` | `#07080A` | Bakgrund, "salongen" |
| `ink-2` | `#0E0F12` | Upphöjda ytor, kort |
| `line` | `#1E2026` | Hårlinjer, ramar |
| `paper` | `#F2EFE8` | Huvudtext, rubriker (varm vit, som projektorljus) |
| `mute` | `#9A988F` | Brödtext |
| `dim` | `#5E5D57` | Etiketter, metadata |
| `lime` | `#C6F432` | Ottoniq-accent. **Bara** för ring-knappar och "live"-markeringar. Aldrig dekoration. |

Regel: på en skärm ska lime förekomma högst två gånger. Det är ringknappen som ska synas.

## 5. Typografi

- **Display:** *Instrument Serif* (Google Fonts). Rubriker, stora citat, siffror. Kursiv för betoning av ett ord.
- **Text/UI:** *Instrument Sans*. Brödtext, knappar, etiketter.

| Stil | Storlek | Övrigt |
|---|---|---|
| Hero | `clamp(3.25rem, 11vw, 10rem)` | Serif, line-height 0.92, tracking -0.03em |
| Scenrubrik | `clamp(2.5rem, 7vw, 6rem)` | Serif, line-height 0.95 |
| Underrubrik | `clamp(1.5rem, 3vw, 2.25rem)` | Serif |
| Bröd | 18px (17px mobil) | Sans, line-height 1.6, färg `mute`, max ~60 tecken/rad |
| Etikett | 12px | Sans, versaler, letter-spacing 0.18em, färg `dim` |

## 6. Layout

- Max bredd innehåll: `1280px`, sidmarginal `20px` mobil / `40px` desktop.
- Projektbilder går **kant till kant** (eller nästan) — de är filmen.
- Generös luft: minst `py-28` mellan scener på desktop, `py-20` mobil.
- Mobil först. Ringknappen ska alltid vara nåbar med tummen (fast knapp i botten på mobil).

## 7. Rörelse

- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` överallt.
- **Öppning:** letterbox — två svarta band dras undan uppåt/nedåt när sidan laddar (900 ms), sen tonar titeln in rad för rad.
- **Scroll:** element tonas in och glider 24px uppåt (`.reveal`). Projektbilder skalar från 0.92 → 1 medan de scrollas in.
- **Hover:** bilder zoomar max 2 %. Länkar får understrykning som ritas.
- `prefers-reduced-motion`: allt rörligt stängs av, innehållet visas direkt.

## 8. Komponenter

- **Ringknapp (primär):** lime bakgrund, svart text, telefonikon, numret utskrivet. Finns i: hero, nav, efter varje scen, slutscen, fast mobilknapp.
- **Etikett-rad:** `01 — Ödsmålsburgaren · 2026 · Live` med en liten pulserande lime-prick vid "Live".
- **Logga:** `public/logo-ljus.png` (ljus version av `logo.png` för mörk bakgrund — guld behålls). Originalet `logo.png` används som favicon.
- **Telefonram:** för bestall-sidan. Mörk ram med rundade hörn och en skärmdump (`public/bestall-mobil.webp`) som scrollar sakta upp och ner. Visas på alla skärmar. Uppdatera skärmdumpen när beställningssidan ändras.
- **Slutscen ("eftertexter"):** hela skärmen, stort serif-nummer som går att trycka på.

## 9. Sidstruktur (startsidan)

1. **Öppning** — letterbox, rubrik, en mening om vem Otto är, ringknapp. Kommer besökaren från Ödsmålsburgaren anpassas öppningen (lugnt och proffsigt — en rad, inte en ny sida):
   - `?utm_source=odsmalsburgaren&utm_medium=hemsida` → "Välkommen från Ödsmålsburgaren — det är jag som har byggt deras hemsida." Länken under pekar på scen 01.
   - `?utm_source=odsmalsburgaren&utm_medium=bestallning` → samma rad men "beställningssystem", länken pekar på `#bestallning`.
   - Utan UTM men med referrer från odsmalsburgaren.se / bestall.odsmalsburgaren.se gäller samma sak.
2. **Live-remsa** — rullande rad med de sajter som är live just nu.
3. **Scen 01: Ödsmålsburgaren** — hemsidan + beställningssystemet (bestall.odsmalsburgaren.se).
4. **Scen 02: Maltes Stig.**
5. **Vad jag bygger** — tre saker: hemsida, beställning online, skötsel efteråt.
6. **Så går det till** — fyra steg, ultrakort.
7. **Om Otto** — bild från skärgården, lokal och nåbar.
8. **Eftertexter** — "Ring mig." + numret, stort.

## 10. Copy-principer

- Rubriker: max 6 ord.
- Sälj med det kunden får, inte med teknik. "Kunderna beställer i mobilen" > "React + Supabase".
- Varje scen slutar med en uppmaning att ringa.
- Nämn alltid Stenungsund/Bohuslän — det är både säljargument och SEO.
