# Fluorescence, princip (vlastnosti excitačního a emitovaného záření). GFP protein, Kvantové tečky, FRET, FRAP

### 1. Fyzikální princip fluorescence a vlastnosti záření

**Fluorescence** je podtypem fotoluminiscence – jedná se o vyzařování světla atomem či molekulou (fluoroforem) po předchozím pohlcení (absorpci) elektromagnetického záření.

**A. Třífázový proces excitace a emise (Jablonského diagram)**

4.  **Absorpce (Excitace):** Foton excitačního záření dodá energii, která způsobí přechod elektronu ze základního stavu S0 do vyššího excitačního stavu S1 nebo S2 během velmi krátkého času 10<sup>-15</sup> s

5.  **Nezářivý přechod (Vibrační relaxace):** Elektron ve stavu S1 podléhá vnitřní konverzi a vibrační relaxaci na nejnižší vibrační hladinu stavu S1.Při tomto ději se část získané energie vyzáří ve formě **tepla** do okolního prostředí.

6.  **Emise:** Elektron se vrací ze stavu S1 zpět do základního stavu S0 za vyzáření fotonu fluorescenčního záření 10<sup>9</sup> až 10<sup>-8</sup> s.

**B. Srovnání excitačního a emitovaného záření**

![](img/image2.png)

- **Stokesův zákon:** Vlnová délka emitovaného fluorescenčního záření je vždy větší nebo rovna vlnové délce záření excitačního λ<sub>ex</sub> < λ<sub>em</sub>

- **Stokesův posuv (Stokes shift):** Spektrální rozdíl (v nm) mezi maximem excitačního spektra a maximem emisního spektra. Dostatečně velký Stokesův posuv je kritický pro technické oddělení excitačního světla od emitovaného pomocí filtrových kostek v přístrojích.

- **Photobleaching (Fotostříkání / Fotorozpad):** Ireverzibilní chemické poškození struktury fluoroforu v důsledku opakované excitace za přítomnosti kyslíku, což vede ke ztrátě schopnosti vyzařovat fluorescenci.

### 2. GFP (Zelený fluorescenční protein)

**A. Objev a přirozený mechanismus**

- **Objev a izolace:** Osamu Shimomura izoloval GFP v roce 1961 z medúzy *Aequorea victoria* (*Aequorea aequorea*) jako vedlejší produkt při výzkumu na vápník citlivého fotoproteinu **Aequorinu**.

- **Bioluminiscenční přenos v medúze:** Aequorin po vazbě iontů Ca2+ emituje modré světlo (470 nm). V živém organismu se tato energie bezradiačně přenáší na molekulu GFP, která následně vyzáří zelené světlo (508 nm).

**B. Chemická struktura chromoforu**

- Shimomura v roce 1979 po letech laboratorní práce z 100 mg čistého proteinu (získaného z desítek tisíc medúz) určil přesnou strukturu chromoforu.

- **Unikátnost GFP:** Na rozdíl od většiny ostatních fluorescenčních proteinů, které vyžadují navázaný vnější organický fluorofor, vzniká chromofor GFP **autokatalytickou cyklizací a dehydrogenací** přímo z vlastní sekvence tří aminokyselin (**Serin – Tyrosin – Glycin**, Ser65-Tyr66-Gly67) uvnitř beta-barelu bez potřeby jakýchkoliv vnějších enzymů či kofaktorů.

**C. Molekulární vývoj a Nobelova cena za chemii (2008)**

1.  **Osamu Shimomura:** Objev, izolace a objasnění chemické struktury chromoforu.

2.  **Martin Chalfie:** Poprvé vnesl gen pro GFP do *E. coli* a *Caenorhabditis elegans*, čímž dokázal, že GFP může fungovat jako univerzální geneticky kódovaný *in vivo* fluorescenční marker.

3.  **Roger Tsien:** Objasnil mechanismus zrání chromoforu a vytvořil cílenými mutacemi paletu barevných variant (YFP, CFP, BFP, mCherry) přesahující celé viditelné spektrum i první FRET biosenzory.

**D. Aplikace a limity**

- **Aplikace:** Příprava fúzních proteinů pro studium lokalizace a transportu v živých buňkách, reportér genové exprese, selekční marker transformovaných buněk a marker pro CRISPR imaging (fúze dCas9-GFP).

- **Nevýhody/Limity:** Molekulová hmotnost (~27 kDa) může sféricky bránit správné funkci fúzovaného proteinu, potenciální toxicita či tvorba ROS. K zrání chromoforu **vyžaduje přítomnost molekulárního kyslíku O2** (nefunguje v anaerobních podmínkách – kde se jako alternativa využívá např. FAST tag).

### 3. Kvantové tečky (Quantum Dots – QDs)

**Nobelova cena za chemii (2023)** – *Moungi Bawendi, Louis Brus a Alexei Ekimov*.

**A. Fyzikální podstata a optické vlastnosti**

- **Struktura:** Anorganické polovodičové nanočástice o průměru **2–10 nm** (složené z 1–50 atomů), nejčastěji tvořené sloučeninami prvků II.–VI. skupiny (CdSe, CdTe, CdS/ZnS) nebo III.–V. skupiny (InP, InAs).

- **Efekt kvantového uvěznění (Quantum Confinement):** Fyzické rozměry nanočástice omezují prostor pro elektronovou vlnu. Tento prostorový limit přímo určuje šířku zakázaného pásu a optoelektronické vlastnosti.

- **Závislost emise na velikosti:**

  - Mají **široké absorpční spektrum** (lze je excitovat libovolným světlem o kratší vlnové délce, např. bílou žárovkou či UV).

  - Mají **velmi úzké a symetrické emisní spektrum**, jehož vlnová délka je **striktně závislá na fyzické velikosti nanočástice**.

  - **Menší nanočástice (2 nm)** emitují světlo o vyšší energii v modré/fialové oblasti (~400–460 nm), zatímco **větší nanočástice (7 nm)** emitují světlo v červené až blízké infračervené oblasti (\>600 nm).

**B. Výhody a biomedicínské využití**

- **Přednosti:** Mimořádně vysoká intenzita fluorescence, dlouhá doba života a **vysoká photostabilita** (odolnost voči fotostříkání a chemické degradaci).

- **Využití:** Multiplexové *in vivo* i *in vitro* zobrazení, sledování transportu léčiv a **cílené diagnostiky nádorů**.

  - *Příklad z přednášek:* Konjugace Kvantových teček s DNA aptamerem specifickým pro mutovaný mucin **MUC1** (nádorový marker nadměrně exprimovaný u ovariálního karcinomu) umožňuje aktivní cílení a zobrazování nádorové tkáně u myších modelů *in vivo*.

### 4. FRET (Förstrův rezonanční přenos energie)

**A. Princip**

- **FRET** představuje bezradiační (nekovalenční) přenos energie z excitovaného **donorového fluoroforu** na **akceptorový fluorofor**, ke kterému dochází při jejich těsné prostorové blízkosti (typicky \<10 nm).

- **Klíčová podmínka:** Musí docházet k **překryvu emisního spektra donoru s absorpčním spektrem akceptoru**.

- **Projev:** Při rozběhnutí FRET dochází ke **zhášení (poklesu) fluorescence donoru** a současně k **vyzáření emise akceptorem** na delší vlnové délce.

**B. Využití v MTSB**

- **Sledování molekulární dynamiky:** Měření protein-proteinových interakcí, interakcí protein-DNA a proteinových konformačních změn v reálném čase.

- **FRET biosenzory:** Konstrukce genetically-encoded senzorů, kde jsou donorový a akceptorový protein (např. CFP a YFP) propojeny senzitivní doménou; biochemical reakce či vazba ligandu vyvolá konformační změnu, která oddálí nebo přiblíží fluorofory, což vede ke změně FRET signálu.

- **TR-FRET (Time-Resolved FRET):** Pokročilá varianta využívající jako donor cheláty lanthanoidů (např. Terbium) s dlouhou dobou života emise. Měření probíhá s časovým zpožděním po excitačním pulzu, což kompletně **eliminuje krátkožijící autofluorescenci pozadí** biologického vzorku.

### 5. FRAP (Fluorescence Recovery After Photobleaching)

**A. Princip metody**

**FRAP** je mikroskopická technika určená ke sledování **molekulární mobility, difúze a dynamiky** proteinů či lipidů v živých buňkách a na membránách.

- **Postup v 3 krocích:**

  1.  Změření počáteční intencity fluorescence v definované oblasti zájmu (ROI).

  2.  **Fotostříkání (Photobleaching):** Místní zničení fluoroforů ve vybrané oblasti velmi intenzivním, krátkým laserovým pulzem (intenzita fluorescence v místě klesne k nule).

  3.  **Obnova fluorescence (Recovery):** Kontinuální měření návratu fluorescence do vybělené oblasti. K obnově dochází díky **lateralní difúzi** čerstvých, nevybělených fluorescenčních molekul z okolí. Rychlost obnovy udává difúzní koeficient a podíl mobilní/imobilní frakce proteinu.

**B. Konkrétní příklad z přednášky (Rab5a GTPáza)**

- Studium regulátoru endocytózy **Rab5a** (malá GTPáza) spjatého s ranými endozomy. Metodou FRAP se srovnává dynamika vazby wild-type (WT) formy Rab5a oproti konstitutivně aktivní mutaci **Rab5a Q79L**. Vyšší rychlost obnovy fluorescence ukazuje na dynamičtější výměnu proteinu mezi membránou endozomu a cytosolem.

**Shrnutí a argumentační tipy pro kolokvium:**

- **GFP vs. Kvantové tečky:** GFP je ideální pro genetickou fúzi s proteiny v živých buňkách, ale podléhá fotostříkání a vyžaduje O2. QDs jsou anorganické, photostabilní a jejich barvu určuje fyzická velikost (efekt kvantového uvěznění), vyžadují však chemickou biokonjugaci.

- **FRET vs. FRAP:** FRET měří **prostorovou vzdálenost a interakci** dvou molekul (\<10 nm), zatímco FRAP měří **pohyb, difúzi a mobilitu** jedné populace molekul v čase.
