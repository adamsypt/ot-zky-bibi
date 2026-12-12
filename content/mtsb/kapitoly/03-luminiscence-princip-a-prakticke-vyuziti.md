# Luminiscence – princip a praktické využití

### 1. Fyzikálně-chemická podstata a základní pojmy

Luminiscence je obecně definována (dle E. Wiedemanna, 1889) jako **spontánní záření tělesa, které představuje přebytek nad jeho teplotním zářením a je charakterizováno trváním značně převyšujícím periodu světelných kmitů**. Na rozdíl od inkandescence (teplotního záření) jsou excitace a emise odděleny přechodovými ději a energetickými stavy.

**Principiální mechanismus (Jablonského diagram):**

1.  **Absorpce (Excitace):** Molekula pohltí foton o energii E = h · f = h · c / λ, čímž elektron přejde ze základního stavu (S0) do vyššího excitačního stavu (S1, S2).

2.  **Nezářivý přechod:** Dochází k vibrační relaxaci a vnitřní konverzi na nejnižší vibrační hladinu prvního excitačního stavu (S1).

3.  **Emise:** Návrat elektronu ze stavu (S1) do základního stavu (S0) za vyzáření fotonu.

- **Stokesův zákon:** Vlnová délka emitovaného světla je **větší nebo rovna** vlnové délce světla excitačního λ<sub>ex</sub> < λ<sub>em</sub>. Emitované záření má tedy **nižší energii**.

- **Stokesův posuv:** Spektrální rozdíl mezi maximem excitačního a emisního spektra.

- **Photobleaching (Fotostříkání / Fotorozpad):** Ireverzibilní chemická destrukce struktury fluoroforu v důsledku opakované excitace za přítomnosti kyslíku, vedoucí ke ztrátě schopnosti fluoreskovat.

### 2. Klasifikace luminiscence podle budící energie

Podle typu energie dodané do systému dělíme luminiscenci na:

![](img/image1.png)

### 3. Vnitřní vs. Vnější fotoluminiscence (Tagy vs. Sondy)

**A. Vnitřní (Intrinsic / Nativní) fluorescence**

Pozorujeme ji bez nutnosti vnějšího zásahu do systému:

- **Proteiny:** Způsobena aromatickými aminokyselinami – **tryptofan (Trp)**, **tyrosin (Tyr)** a **phenylalanin (Phe)**. Tryptofan (indolový kruh) je **dominantní fluorofor** s absorpcí 240–300 nm a emisí v UV oblasti.

- **Metabolity a kofaktory:** Redukované formy **NADH/NADPH** a oxidované flavoproteiny (**FAD/FMN**), vitamin A (emise v modré až žluté oblasti).

- **Katalytická centra a pigmenty:** Cytochromy, peroxidázy, myoglobin, chlorofyl (červená emise).

**B. Vnější (Extrinsic) luminiscence**

Do vzorku se přidávají umělé fluorofory:

1.  **Fluorescenční značky (TAGY):** Váží se k biomolekulám **KOVALENTNĚ** -NH2, -SH skupiny proteinů nebo na nukleové kyseliny). Slouží k jasné identifikaci polohy a sledování pohybu cílů.

2.  **Fluorescenční sondy:** Váží se k buněčným strukturám **NEKOVALENTNĚ**. Často výrazně mění svůj kvantový výtěžek či spektrální posuv podle mikroprostředí (pH, polarita membrány, přítomnost iontů).

### 4. Přehled typů fluoroforů a moderních značících systémů

1.  **Organická barviva:**

    - *Klasická:* Fluorescein (FITC), Rhodamin (TRITC), Cy3/Cy5/Cy7, Alexa Fluor. Mají malé rozměry, což minimalizuje narušení biologické funkce.

2.  **Biologické geneticky kódované fluorofory:**

    - **GFP (Green Fluorescent Protein) a jeho deriváty:** Objev z medúzy *Aequorea victoria* (Shimomura, Chalfie, Tsien – Nobelova cena 2008). Chromofor GFP vzniká auto-katalytickou cyklizací a dehydrogenací sekvence **Ser65-Tyr66-Gly67** uvnitř beta-barelu bez potřeby vnějších enzymatických kofaktorů.

3.  **Kvantové tečky (Quantum Dots – QD):**

    - Anorganické nanočástice (Nobelova cena 2023 – Bawendi, Brus, Ekimov). Vzhledem k efektu **kvantového uvěznění (quantum confinement)** určuje jejich fyzická velikost emisní vlnovou délku: **menší nanočástice (2 nm) emitují modré světlo (vyšší energie), větší (7 nm) červené světlo**. Vynikají vysokou intenzitou a odolností vůči photobleachingu; lze je konjugovat s ligandy pro *in vivo* cílení nádorů.

4.  **Pokročilé specializované Tagy z přednášek (Příklady do debaty):**

    - **FAST Tag (*Fluorescence-Activating and Absorption-Shifting Tag*):** Malý genetický tag (~14 kDa odvozený z PYP), který reverzibilně váže membránově permeabilní syntetické fluorogeny (deriváty HBR). Umožňuje dynamické přepínání fluorescence a funguje i v **anaerobním prostředí** (na rozdíl od GFP, který vyžaduje O2.

    - **SunTag a MoonTag:** Peptidové pole (multimerizované epitopy) zařazené do sekvence cílového proteinu. V buňce se na ně váží specifické jednovláknové protilátky (scFv nebo nanobodies) fúzované s GFP. Zajišťují **masivní zesílení signálu**, což umožňuje sledovat translaci **jediných molekul mRNA v reálném čase**.

    - **MS2 / MCP systém:** Sekvence tvořící RNA vlásenky (MS2 loops), na které se vysoce specificky váže obalový protein fága MS2 (MCP) fúzovaný s GFP. Slouží k vizualizaci a sledování **transkripce jediné molekuly RNA** v živé buňce.

### 5. Praktické využití luminiscence v MTSB

- **FRET (Förstrův rezonanční přenos energie):**

  - Nekovalenční, bezradiační přenos energie z donorového fluoroforu na akceptorový při jejich těsné prostorové blízkosti (\<10 nm). Vyžaduje překryv emisního spektra donoru s absorpčním spektrem akceptoru.

  - *Využití:* Studium protein-proteinových interakcí, konformačních změn a FRET biosenzorů v živých buňkách.

  - **TR-FRET (Time-Resolved FRET):** Využívá cheláty lanthanoidů (např. Terbium) s dlouhou dobou života emise; měření probíhá s časovým zpožděním po excitačním pulzu, čímž se **způsobí kompletní eliminace autofluorescence pozadí**.

- **Bioluminiscenční a viabilitní eseje (Cytotoxicita):**

  - **RealTime-Glo MT:** Buněčně permeabilní pro-substrát (pro-furimazin) je živými metabolicky aktivními buňkami redukován na furimazin. Ten je po uvolnění do média zpracován dodanou **NanoLuc luciferázou** za vzniku bioluminiscence úměrné počtu živých buněk (umožňuje kontinuální měření až 72 h).

  - **Resazurin (Alamar Blue):** Nefluorescenční modrý resazurin je redukován závisle na NADH/NADPH na růžový **resorufin**, který silně fluoreskuje 560<sub>Ex</sub>/590<sub>Em</sub> nm.

  - **CellTiter-Fluor:** Detekuje proteázovou aktivitu živých buněk odštěpením zhášeče z GF-AFC dipeptidu.

- **Měření mitochondriálního membránového potenciálu** Δψ**:**

  - Lipofilní kationtové sondy akumulující se v matrici funkčních mitochondrií úměrně potenciálu (-150 mV).

  - **JC-1:** Při vysokém potenciálu tvoří **J-agregáty** (červená fluorescence); při depolarizaci se uvolňuje do cytosolu jako monomer (zelená fluorescence) – pokles poměru Č/Z značí depolarizaci a apoptózu. Další sondy: TMRM, TMRE, Rhodamin 123.

- **Fluorescenční hybridizace *in situ* (FISH) a qPCR:**

  - Využití fluorescenčně značených DNA/RNA sond k lokální detekci chromozomálních aberací (např. trisomie 21), mutací či patogenů v jádře.

  - **TaqMan sondy:** Hydrolyzační sondy se zhášečem (quencher) na 3' konci a fluoroforem na 5' konci; 5' exonukleázová aktivita Taq polymerázy při PCR sondu odštěpí a uvolní fluorescenční signál.

- **Průtoková cytometrie a mikroskopie:**

  - Kvantifikace povrchových a vnitrobuněčných znaků, třídění buněk (FACS), imunofluorescence, DNA microarrays.

### 💬 Tipy pro vědeckou debatu u kolokvia

1.  **Zdůrazni rozdíl mezi GFP a Luciferázou:** GFP je fluorofor (vyžaduje vnější foton pro excitaci), zatímco Luciferáza je enzym katalyzující chemickou reakci (bioluminiscence nevyžaduje osvícení vzorku, což eliminuje autofluorescenci pozadí a photobleaching).

2.  **Historický přechod od Aequorinu k GFP:** V debatě můžeš zmínit O. Shimomuru, který původně izoloval fotoprotein **Aequorin** (emitující modré světlo po vazbě Ca2+. Zjistil, že v živé medúze se tato energie bezradiačně přenáší na GFP, který pak svítí zeleně.

3.  **Příklad využití anaerobního značení:** Pokud zkoušející narazí na limity GFP (potřeba molekulárního kyslíku pro zrání chromoforu), navrhni jako alternativu **FAST tag**, který funguje i v anaerobních podmínkách.

<!-- -->
