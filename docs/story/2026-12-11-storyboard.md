# Povestea — storyboard video (scroll)

Data: 2026-12-11 · Status: propunere, așteaptă aprobarea proprietarului

## Ideea
O singură zi, de la zori până noaptea, văzută doar prin locuri, obiecte și lumină — fără oameni, fără fețe.
Camera „călătorește”: drum → sat → căminul cultural → masa cu analize. Apoi trece timpul (câteva zile) și suntem într-o bucătărie la apus, cu rezultatele pe masă. Camera iese pe fereastră și urcă deasupra satului, în noapte.

Video-ul nu rulează singur: **scroll-ul îl mișcă**. Derulezi în jos → camera merge înainte. Derulezi în sus → merge înapoi. De aceea fiecare mișcare trebuie să arate bine și invers.

## Reguli pentru toate clipurile
- Fără oameni, fără mâini, fără fețe, fără animale, fără mașini, fără text lizibil.
- Același anotimp peste tot: **vară târzie** (ca în prima poză, care a plăcut).
- Mișcare continuă de cameră, lentă și constantă (fără tăieturi, fără opriri bruște), ca să se „scurgă” bine la scroll.
- Plus mișcare în decor: ceață care plutește, iarbă și frunze în vânt, perdele, aburi, lumini care se aprind. Asta dă viață fără oameni.
- Fiecare clip **începe exact pe ultimul cadru al clipului dinainte**, ca să nu sară imaginea.
- Fără sunet (generate_audio: false). Model: Seedance 2.0 Fast, 720p, 8 s, 16:9. Mai târziu: aceleași clipuri în 9:16 pentru telefon.

## Cadre-cheie (poze fixe care leagă clipurile)
| Cod | Ce e | Stare |
|---|---|---|
| K1 | Drum în zori, ceață, salcâmi | ✅ există (01-zori) |
| K2 | Strada satului, **vara**, dimineața | 🔁 de refăcut (acum e iarnă) |
| K3 | Ușa deschisă a căminului cultural, văzută din stradă | 🆕 de făcut |
| K4 | Masa cu stetoscop, tensiometru, eprubete, EKG | ✅ există (03) |
| K5 | Bucătăria la apus, dosar, ceai, telefon | ✅ există (04) |
| K6 | Satul noaptea, cer adânc, lumini calde | ✅ există (05) |

---

## Regula proprietarului (2026-12-11)
Tot ce se vede în fundal vine din clipurile AI. Fără efecte desenate din cod (fără logo, linii sau tranziții făcute în cod). Codul doar leagă clipurile de scroll și pune textul.

## Clip 1 — Zori (versiunea 2): ceața cu inima de lumină
**Start:** K0-EKG (`00-ceata-ekg.png`): ceață deasă în zori, soarele în spate; lumina și ceața formează o inimă și linia EKG din logo, turcoaz-alb.
**Mișcare:** la primul scroll, linia de lumină și inima **se rup** odată cu ceața, care se dă în lături ca o cortină; soarele iese, apare **aleea de salcâmi**, camera alunecă printre copaci și intră în sat (final pe K2). Scroll mai scurt decât în versiunea 1.
**Prompt clip:**
> Continuous cinematic forward dolly shot. It starts inside thick glowing white-gold morning fog where sunlight and mist form a luminous heart and a turquoise-white heartbeat EKG line of light across the sun. As the camera begins to move forward, the glowing heartbeat line and the heart of light tear apart and dissolve into drifting wisps together with the fog, which rips open and rolls aside to both sides; sun rays burst through the gaps and an alley of tall leafy acacia trees appears along the country road. The camera glides down the tree alley in warm golden light, leaves moving in a light breeze, until the first old village houses with tiled roofs appear and the camera enters a quiet village street of pastel Banat houses under walnut trees, a wooden bench on the right. Late summer. Steady constant speed, no cuts, no shake. Photorealistic, 35mm film look, subtle film grain. No people, no vehicles, no animals, no text.

## Clip 1 — Zori (versiunea 1, înlocuită): „Sănătatea începe cu prevenția.”
**Povestea:** Încă e liniște. Soarele abia răsare. Cineva pornește la drum spre un sat departe de oraș.
**Ce se vede:** drumul gol printre câmpuri, ceața care plutește, soarele care urcă, salcâmii care trec pe lângă cameră.
**Mișcare:** camera e jos, aproape de asfalt, și **alunecă înainte pe drum** (dolly lung), urcă puțin pe final. Pe drum apar primele case. Soarele urcă, lumina devine aurie.
**Start → final:** K1 → K2
**Prompt:**
> Continuous cinematic forward dolly shot, low camera gliding smoothly along an empty country road at dawn through the flat Banat plain in western Romania, in late summer. Morning mist drifts slowly over green fields, acacia trees pass by on both sides, their leaves moving gently in a light breeze. The sun rises above the horizon and the light turns warm and golden. Toward the end the camera rises slightly as the first village houses with tiled roofs appear at the end of the road and the camera enters the village street. Steady constant speed, no cuts, no shake. Photorealistic, 35mm film look, soft natural light, subtle film grain. No people, no vehicles, no animals, no text.

## Clip 2 — Satul: „Acolo unde medicul e departe.”
**Povestea:** Satul se trezește, dar e gol și liniștit. Banca e goală, porțile închise. Aici medicul e departe. Dar azi, o ușă e deschisă.
**Ce se vede:** case vechi bănățene, poartă de lemn, banca goală, o fereastră luminată, praf în razele soarelui, frunze care cad ușor.
**Mișcare:** camera **merge lent pe stradă**, trece pe lângă banca goală și poarta veche, apoi **se rotește ușor spre dreapta** și se oprește în fața căminului cultural, cu ușa larg deschisă și lumină caldă înăuntru.
**Start → final:** K2 → K3
**Prompt:**
> Continuous cinematic tracking shot moving slowly down a quiet village street in Timiș county, Romania, on a late summer morning. Old Banat village houses with gables facing the street, faded pastel facades, tall wooden gates, an empty wooden bench by a fence. Soft mist lifts, dust floats in sunbeams, a few leaves drift down, a lace curtain moves in an open window. The camera passes the empty bench and the old gate, then turns gently to the right and comes to face the village cultural hall, a simple old building whose double door stands wide open with warm light inside, small turquoise ribbons on the door. Steady constant speed, no cuts. Photorealistic, 35mm film look, subtle film grain. No people, no animals, no cars, no text.

## Clip 3 — Ziua sănătății: „Aducem medicul mai aproape.”
**Povestea:** Ușa e deschisă pentru toată lumea. Înăuntru, totul e pregătit: analize, consult, EKG. Gratuit, și pentru cei fără asigurare.
**Ce se vede:** sala luminoasă, scaunele așezate, perdelele în vânt, lumina prin ferestre, masa cu aparatele.
**Mișcare:** camera **trece pragul**, intră în sală, **alunecă printre scaune** spre masă și face un **push-in lent** până aproape de banda EKG, unde linia inimii umple cadrul.
**Start → final:** K3 → K4 (apoi push-in pe banda EKG)
**Prompt:**
> Continuous cinematic shot: the camera glides through the open double door into a bright village cultural hall prepared for a free health check day, moves slowly between rows of folding chairs, white curtains with turquoise ribbons sway gently in the breeze, sunbeams cross the room with floating dust. The camera arrives at a table with a white cloth holding a stethoscope, a blood pressure cuff, a rack of blood test tubes and a printed EKG strip, then pushes in slowly until the heartbeat line on the EKG paper fills the frame. Steady constant speed, shallow depth of field at the end, no cuts. Photorealistic, 35mm film look, subtle film grain. No people, no hands, no faces, no readable text.

## Trecerea 3 → 4 (clip AI scurt, nu din cod)
Start: ultimul cadru din Clip 3 (linia EKG pe hârtie umple ecranul). Final: K5 (bucătăria la apus). AI-ul face trecerea: lumina zilei se stinge spre apus, hârtia EKG devine dosarul cu rezultate pe masa din bucătărie. Text pe site: „Câteva zile mai târziu…”. Risc: transformările pot ieși ciudat; la nevoie, o refacem.

## Clip 4 — După diagnostic: „Nu ești singur.”
**Povestea:** Rezultatele au venit. Seara, acasă, dosarul stă pe masă. Ceaiul e cald. Telefonul se aprinde: cineva de la asociație sună. Nu ești singur.
**Ce se vede:** aburul ceaiului, lampa care pâlpâie cald, perdeaua de dantelă mișcată de vânt, ecranul telefonului care se aprinde.
**Mișcare:** camera pornește aproape de dosar și ceai, **se retrage lent și se rotește** pe lângă masă (arc), apoi **plutește spre fereastră**, unde se vede cerul de apus peste acoperișuri.
**Start → final:** K5 → final liber (fereastra spre apus); ultimul cadru devine startul clipului 5
**Prompt:**
> Continuous cinematic slow arc shot in a simple rural Romanian kitchen at dusk. Start close on a wooden table with a closed paper folder of medical results and a cup of herbal tea; steam rises softly from the tea, an oil lamp glows warm and flickers gently, a lace curtain moves in the breeze, the phone lying on the table lights up softly with an incoming call. The camera pulls back slowly and arcs around the table, then drifts toward the window, ending framed on the window with a deep blue dusk sky over village rooftops and a church tower. Calm, reassuring, hopeful. Steady constant speed, no cuts. Photorealistic, 35mm film look, shallow depth of field, subtle film grain. No people, no hands, no faces, no readable text.

## Clip 5 — Împreună: „Distanța nu trebuie să stea în calea sănătății.”
**Povestea:** Se lasă noaptea peste sat și vine o furtună: nori grei, vânt, ferestrele calde jos. Apoi, pe cer, **un fulger turcoaz în forma liniei inimii din logo** luminează tot satul. Viața bate și acolo unde e departe. (Cerut de proprietar pe 2026-12-11: fulgerul făcut de AI, nu din cod.)
**Ce se vede:** nori de furtună care se rostogolesc, copaci aplecați de vânt, ferestre aprinse, apoi fulgerul-puls orizontal care aprinde cerul și satul.
**Mișcare:** camera **trece prin fereastră** și **urcă încet deasupra acoperișurilor** (crane up) spre cerul de furtună; pe final, fulgerul în formă de EKG traversează cerul de la stânga la dreapta.
**Start → final:** ultimul cadru din Clip 4 → **K6b** (poză nouă: satul noaptea, furtună, fulger turcoaz în formă de puls EKG). Poza fixă ajută AI-ul să nimerească forma fulgerului; doar din text iese de obicei un fulger obișnuit.
**Prompt K6b (poză):**
> Cinematic wide night shot of a small Romanian village on the Banat plain under a dramatic storm sky: heavy dark rolling clouds, a church tower and tiled rooftops with warm glowing windows low in the frame. Across the sky runs a single bright turquoise lightning bolt shaped exactly like a heartbeat EKG line — a long flat horizontal line with one sharp spike up, one deep spike down and a small bump — glowing and lighting the clouds and the village below. Photorealistic, 35mm film look, subtle film grain. No people, no text.
**Prompt clip:**
> Continuous cinematic shot: the camera moves out through an open kitchen window and rises slowly above the tiled rooftops of a small Romanian village on the Banat plain at night as a storm gathers. Heavy dark clouds roll across the sky, trees bend in the wind, warm windows glow below. Near the end a single bright turquoise lightning bolt shaped like a heartbeat EKG line — flat line, one sharp spike up, one deep spike down, a small bump, then flat again — streaks horizontally across the sky and lights up the clouds and the whole village. Steady constant camera speed, no cuts. Photorealistic, 35mm film look, subtle film grain. No people, no text.
**Pe site:** derulat înapoi, fulgerul se „stinge” și norii se retrag — arată bine și invers. Textul final stă sub fulger.

---

## Cost (Seedance 2.0 Fast, 720p, 8 s = 20 credite / clip)
| Ce | Credite |
|---|---|
| 3 poze noi (K2 vară ✅, K3 ușa căminului, K6b furtuna cu fulger-puls) | 3,75 |
| 5 clipuri desktop | 100 |
| Refaceri (estimat 1–2) | 20–40 |
| Aceleași 5 clipuri pentru telefon (9:16) | 100 + refaceri |

Acum avem **73,61 credite** → ajunge pentru cele 2 poze + **3 clipuri** (Clip 1, 2, 3 = prima parte a poveștii, cea mai importantă). Restul după ce se reîncarcă creditele (Starter: 270 / lună).

## Ce rămâne de hotărât
- Ordinea: întâi Clip 1 singur (20 credite), îl punem pe pagina de test și vedem cum se simte la scroll, apoi restul.
