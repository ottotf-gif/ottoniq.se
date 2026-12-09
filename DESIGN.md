# Ottoniq — DESIGN.md

> Samma innehåll som designskillen `ottoniq-design`. Ändrar du här: ändra skillen också.

Ottoniq säljer **hemsidor som syns** — och att det är **enkelt** för kunden och **stilrent** för deras kunder. Varje sida du bygger är ett bevis på det. Tänk Apple: få saker, mycket luft, varje skärm har en uppgift.

Läs hela filen innan du börjar. Gå igenom checklistan (§9) innan du säger att något är klart.

## 1. Två lägen

| | ottoniq.se | Kundsida / demo |
|---|---|---|
| Bakgrund | Ljus (vitt + varmgrått) | Kundens bilder bär sidan — oftast helskärmsfoto i hero |
| Färg | Havsblått (`--sea`) som enda detalj. Guld bara i loggan. | En accent från kundens logga/varumärke, max |
| Typ | Inter | Inter för text + valfri display-serif om branschen tål det (snickeri, båt, restaurang) |
| Fokus | Vad Otto gör + portföljen | Vad kunden gör + hur man når dem |

## 2. Grundprinciper

1. **En sak per skärm.** Om en sektion har två budskap: dela den.
2. **Bilden först, texten sen.** Visa arbetet i stället för att beskriva det.
3. **Kort text.** Rubrik max 6 ord. Brödtext max 2 meningar per stycke.
4. **Lugn.** Inget rör sig utan anledning. Inget blinkar.
5. **Ärlighet.** Bara riktiga kunder, riktiga bilder, riktiga uppgifter. Demos märks "Koncept".

## 3. Tokens — ottoniq.se

```
--bg:        #FFFFFF   huvudbakgrund
--bg-alt:    #F5F5F7   varannan sektion, kort
--ink:       #1D1D1F   rubriker, knappar
--ink-2:     #6E6E73   brödtext
--ink-3:     #86868B   etiketter, metadata
--line:      #D2D2D7   hårlinjer
--sea:       #1B3A4E   havsblått — knappar, etiketter, länkar, avslutande band
--sea-2:     #142C3C   sidfot under det blå bandet
--gold:      #C9A84C   ENDAST i loggan
```

Havsblått används på exakt tre sorters ställen: knappar, små etiketter/länkar, och det mörka bandet längst ner ("Ring så pratar vi" + sidfot). Aldrig som bakgrund på kort, aldrig i rubriker, aldrig som gradient.

Radier: knappar och kort **8px**. Bilder i kort **6px**. Aldrig piller (9999px) utom på små taggar.
Skuggor: inga. Separera med bakgrundsfärg (`--bg` / `--bg-alt`) eller en hårlinje.

## 4. Typografi

Inter (variabel). Ladda via `@fontsource-variable/inter` eller Google Fonts.

| Stil | Storlek | Vikt | Övrigt |
|---|---|---|---|
| Hero | `clamp(3rem, 8vw, 6.5rem)` | 600 | tracking -0.035em, line-height 1.02 |
| H2 | `clamp(2.25rem, 5vw, 4rem)` | 600 | tracking -0.03em, line-height 1.05 |
| H3 | 24–28px | 600 | tracking -0.02em |
| Ingress | 21–24px | 400 | färg `--ink-2`, line-height 1.4 |
| Bröd | 17px | 400 | `--ink-2`, line-height 1.5 |
| Etikett | 14px | 500 | `--ink-3`, ingen versal-spärrning på ottoniq.se |

Kundsidor får använda versaler med spärrning (0.18em) i etiketter — det passar fotobaserade hero-sektioner (se Demo 1–3).

## 5. Layout

- Innehållsbredd 1120px, sidmarginal 24px mobil / 48px desktop.
- Luft mellan sektioner: 120–160px desktop, 80px mobil.
- Rubriker centrerade i sektioner som presenterar (vad jag gör, så syns du). Vänsterställt i portfölj och hero.
- Mobil först. Ring-knappen alltid inom tumavstånd.

## 6. Komponenter

**Primärknapp:** `--sea` bakgrund, vit text (på blått band: vit knapp, blå text), 8px radie, 14px 22px padding, 16px/500. Hover: opacitet 0.85.
**Sekundär:** textlänk i `--ink` med pil `→` eller `↓`. Ingen ram.
**Portföljkort:** `--bg-alt`, 8px radie, padding 32px. Etikett överst (`Hemsida · Live`, `Beställning · Live`, `Koncept · Bygg`), rubrik, en mening, skärmdump längst ner som går ut mot kortets kant. Korten ligger i en horisontell rad med `scroll-snap-type: x mandatory`, nästa kort syns till hälften. Pilknappar (cirkel 40px, hårlinje) uppe till höger på desktop; svep på mobil.
**Portfölj: live och koncept separat.** Riktiga kunder i en egen sektion ("Portfölj · Live", dragbara kort). Demos i en egen sektion ("Koncept", rutnät med tre kort, tydligt märkta "Inga riktiga företag"). Blanda aldrig.
**Tjänsteruta:** `--bg` på `--bg-alt`-sektion (eller tvärtom), 8px radie, ikon i linjestil 28px, rubrik, en mening.
**Telefonram:** svart ram 36px radie, skärmdump inuti. Enda stället där stor radie är ok — det är en telefon.

## 7. Rörelse

- Tona in + 16px uppåt vid scroll, 700ms, `cubic-bezier(0.22, 1, 0.36, 1)`. En gång per element.
- Kort i portföljen snäpper. Inga karuseller som går av sig själva.
- `prefers-reduced-motion`: allt av.

## 8. Förbjudet (AI-slop)

- Gradienter som dekoration, glow, neonskuggor, glassmorphism
- Blinkande eller pulserande prickar, "live"-animationer
- Pillerknappar och kraftigt rundade kort (>12px)
- Emojis i UI-text
- Påhittade siffror, recensioner, kundlogotyper eller "500+ nöjda kunder"
- Byråsvenska: "skräddarsydda lösningar", "digital närvaro", "vi brinner för", "ta ditt företag till nästa nivå"
- Ikon + rubrik + text i rutnät med 6+ rutor
- Stockfoton med folk som pekar på skärmar
- Fler än en accentfärg
- Priser på ottoniq.se (pris tas i samtalet)
- Kontaktformulär på ottoniq.se (bara telefon)

## 9. Checklista innan publicering

- [ ] Varje sektion har en uppgift — kan du säga den i en mening?
- [ ] Rubriker ≤ 6 ord, inga förbjudna fraser
- [ ] ottoniq.se: bara havsblått + guld i loggan / kundsida: bara en accent
- [ ] Live-projekt och koncept ligger i olika sektioner
- [ ] Inga platshållare ([Rubrik], [Företagsnamn]) syns i något som visas
- [ ] Inga radier > 12px utom telefonram
- [ ] Inget rör sig av sig självt, inget blinkar
- [ ] Alla bilder är riktiga eller märkta "Koncept"
- [ ] Telefonnumret syns utan att scrolla på mobil
- [ ] Testat på 390px bredd och 1440px bredd
- [ ] Title + meta description innehåller ort och tjänst
- [ ] Lighthouse: prestanda > 90 i mobil

## 10. Copy

Skriv som Otto pratar: du-tilltal, korta meningar, konkreta ord.

Bra: "Kunderna beställer i mobilen." "Jag sköter resten." "Du ser sidan innan du bestämmer dig."
Dåligt: "Vi erbjuder en omfattande lösning för er digitala närvaro."

## 11. ottoniq.se — sidstruktur (V2)

1. **Hero** — "Hemsidor som syns." + ingress + Ring / Se portföljen. Besökare från Ödsmålsburgaren (UTM `utm_source=odsmalsburgaren`, `utm_medium=hemsida|bestallning`, eller referrer) får en grå textrad överst: "Hej från Ödsmålsburgaren…" / "Hoppas burgaren smakar…".
2. **Portfölj · Live** — dragbara kort: Ödsmålsburgaren (hemsida), Ödsmålsburgaren (beställning, telefonram), Maltes Stig.
3. **Koncept** — tre demos i rutnät (ottoniq-demo1–3.bolt.host).
4. **Tjänster** — Hemsida · Beställning · Bokning.
5. **Så syns du** — Google, kartan, mobilen, snabbhet.
6. **Enkelt för dig** — tre steg.
7. **Om** — en rad + liten bild.
8. **Ring så pratar vi** — havsblått band, sen sidfot i `--sea-2`.

Inga priser, inga formulär, ingen e-post synlig. Bara telefon.
