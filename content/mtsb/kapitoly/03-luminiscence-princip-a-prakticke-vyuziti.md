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

4.  **Pokročilé specializované tagy:**

    - **FAST Tag** – malý genetický tag (~14 kDa z PYP) reverzibilně vážící syntetické fluorogeny; funguje i v **anaerobním prostředí** (na rozdíl od GFP vyžadujícího O2).

    - **SunTag / MoonTag** (zesílení signálu scFv/nanobody-GFP) a **MS2/MCP** (značení RNA) → sledování translace a transkripce jednotlivých molekul. *(detailně → ot. 22)*

### 5. Praktické využití luminiscence (přehled – detaily v dalších otázkách)

- **FRET / TR-FRET** – přenos energie donor→akceptor na <10 nm; interakce a konformace proteinů. *(→ ot. 5)*
- **Bioluminiscenční eseje** – RealTime-Glo (NanoLuc + furimazin), reporterové eseje s luciferázou, BRET. *(→ ot. 7)*
- **Viabilitní eseje** – resazurin→resorufin, CellTiter-Fluor. *(→ ot. 11)*
- **Membránový potenciál mitochondrií** – **JC-1** (červené J-agregáty ↔ zelený monomer při depolarizaci), TMRM, Rhodamin 123.
- **FISH a qPCR s TaqMan sondou** – detekce aberací a kvantifikace DNA. *(→ ot. 6)*
- **Průtoková cytometrie / FACS, imunofluorescence, microarrays** *(→ ot. 4)*

### 💬 Tipy pro vědeckou debatu u kolokvia

1.  **Zdůrazni rozdíl mezi GFP a Luciferázou:** GFP je fluorofor (vyžaduje vnější foton pro excitaci), zatímco Luciferáza je enzym katalyzující chemickou reakci (bioluminiscence nevyžaduje osvícení vzorku, což eliminuje autofluorescenci pozadí a photobleaching).

2.  **Historický přechod od Aequorinu k GFP:** V debatě můžeš zmínit O. Shimomuru, který původně izoloval fotoprotein **Aequorin** (emitující modré světlo po vazbě Ca2+. Zjistil, že v živé medúze se tato energie bezradiačně přenáší na GFP, který pak svítí zeleně.

3.  **Příklad využití anaerobního značení:** Pokud zkoušející narazí na limity GFP (potřeba molekulárního kyslíku pro zrání chromoforu), navrhni jako alternativu **FAST tag**, který funguje i v anaerobních podmínkách.

<!-- -->
