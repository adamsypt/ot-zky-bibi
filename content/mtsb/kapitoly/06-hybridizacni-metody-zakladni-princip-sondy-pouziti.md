# Hybridizační metody (základní princip), sondy, použití/ metody

### 1. Základní princip hybridizačních metod

**Hybridizace nukleových kyselin (NK)** je založena na schopnosti jednovláknových molekul DNA nebo RNA (**ssDNA / ssRNA**) tvořit stabilní dvouvláknové hybridní komplexy s jinou molekulou NK na základě **komplementarity bází** (vazby G-C se 3 vodíkovými můstky, A-T / A-U se 2 vodíkovými můstky).

**A. Fyzikálně-chemický průběh:**

1.  **Denaturace (Tání DNA):** Působením vysoké teploty (typicky 95 °C) nebo chemických denaturancií (formaldehyd, formamid, NaOH) dochází k rozrušení vodíkových můstků a rozdělení dsDNA na dvě samostatná vlákna.

2.  **Renaturace / Reasociace (Hybridizace):** Při pozvolném chlazení na optimální hybridizační teplotu a za přítomnosti komplementární značené sondy dochází k nasedání sondy na cílovou sekvenci.

**B. Parametry ovlivňující hybridizaci (tzv. Stringence):**

- **Teplota hybridizace (obvykle 55–65 °C):** Vyšší teplota zvyšuje specifitu (dovoluje vazbu pouze dokonale komplementárním sekvencím); nízká teplota vede k nespecifickým vazbám.

- **Iontová síla pufru (koncentrace solí, např. SSC):** Kationty Na+ stíní záporný náboj fosfátové kostry a stabilizují duplex.

- **Přítomnost denaturancií (formamid):** Snižuje teplotu tání duplexu Tm, což umožňuje hybridizaci při nižších teplotách bez tepelného poškození vzorku.

### 2. Sondy: Definice, typy a způsoby značení

**Sonda** je definována jako specifický, známý a vymezený úsek nukleové kyseliny (nebo oligonukleotid), který je opatřen detekovatelnou **značkou** a slouží k vyhledání a identifikaci komplementární sekvence ve vzorku testované DNA či RNA.

**A. Typy sond podle délky a původu:**

- **Oligonukleotidové sondy (18–30 bp):** Krátké syntetické sekvence vysoce specifické pro konkrétní bodové mutace či SNP.

- **cDNA sondy (stovky až tisíce bp):** Získané reverzní transkripcí z mRNA; slouží k detekci celých genů nebo mRNA transcriptů na blottech či čipech.

- **Lokusově specifické chromozomální sondy (až stovka kb):** Získané klonováním (např. v BAC vektorech), používané pro FISH.

**B. Typy značení sond (vizualizace hybridu):**

Aby bylo možné dokázat, že hybridizace proběhla, musí být sonda označená:

1.  **Radioaktivní značení:**

    - Historický standard využívající radionuklid **<sup>32</sup>P** (např. na 5' konci pomocí polynukleotidkinázy). Detekce probíhá **autoradiografií** na RTG film.

2.  **Enzymatické / Antigenní (Neradiaoaktivní) značení:**

    - Inkorporace nukleotidů modifikovaných **digoxigeninem (DIG)** nebo **biotinem**. Detekce se provádí imunologicky pomocí protilátky proti DIG konjugované s alkalickou fosfatázou (AP) nebo avidinem/streptavidinem s peroxidázou (HRP).

3.  **Fluorescenční značení:**

    - **Přímé značení:** Sonda obsahuje kovalentně navázaný fluorofor (např. FITC, Cy3, Cy5, 6-FAM).

    - **Dvojitě značené hydrolyzační sondy (TaqMan):** Nese **reportérový fluorofor na 5' konci** a **zhášeč (quencher) na 3' konci**, který v neštěpeném stavu blokuje emisi fluorescence FRET přenosem.

### 3. Přehled hybridizačních metod a jejich využití

Hybridizaci lze provádět na pevném nosiči (membráně), na skleněném čipu, v reálném čase během PCR nebo přímo v buněčném preparátu.

**A. Southern a Northern Blotting (Hybridizace na membráně)**

Klasické blottingové metody vyvinuté Sir Edwinem Southernem (1975):

- **Southern Blotting (Analýza DNA):**

  1.  **Restrikční štěpení** genomické DNA restrikčními endonukleázami.

  2.  **Elektroforetická separace** fragmentů na agarosovém gelu.

  3.  **Transfer (blotting)** separované DNA z gelu na **nylonovou či nitrocelulózovou membránu** (kapilárně nebo kapilárním/elektrickým polem).

  4.  **Fixace DNA:** Trvalé uchycení na membránu pomocí **UV-crosslinku**.

  5.  **Hybridizace** s denaturovanou značenou cDNA/oligonukleotidovou sondou při ~55 °C přes noc.

  6.  **Promývání a detekce:** Odstranění nenavázané sondy a vizualizace <sup>32</sup>P nebo DIG).

  - *Využití:* Historicky detekce velkých reorganizací a mutací v genech *BRCA1/BRCA2* u karcinomu prsu; dnes nahrazováno NGS.

- **Northern Blotting (Analýza RNA):**

  - Analogický postup pro separaci celkové RNA nebo mRNA na formaldehydovém denaturujícím agarosovém gelu.

  - *Využití:* Stanovení **hladiny transkripce a exprese konkrétních genů** a velikosti mRNA transcriptů.

**B. FISH (Fluorescenční hybridizace *in situ*)**

Metoda umožňující detekovat a lokalizovat specifické sekvence DNA nebo RNA **přímo v buňkách, tkáních nebo na chromozomech**.

- **Postup:** Fixace buněk na sklíčku → denaturace chromozomální DNA i fluorescenční sondy → *in situ* hybridizace v komůrce → promytí a fluorescenční mikroskopie.

- **Typy preparátů:**

  - **Interfázní jádra:** Rychlá diagnostika bez nutnosti kultivace buněk do mitózy.

  - **Metafázní chromozomy:** Přesné mapování polohy genu na chromozomových ramenách.

- **Klinické použití:**

  - **Prenatální diagnostika:** Detekce numerických chromozomálních aberací (např. trisomie 21 u Downova syndromu – vizualizace 3 signálů pro chromozom 21).

  - **Onkologie:** Detekce gene amplifikací (např. *HER2/neu* u karcinomu prsu) nebo transLokací (např. fúzní gen *BCR-ABL* u chronické myeloidní leukémie).

  - **Mikrobiologie:** Detekce a identifikace patogenů přímo v tkáňových řezech.

**C. DNA Microarrays (DNA čipy)**

Obrácený princip blottingu: **na skleněném nosiči není fixován vzorek, ale mikromřížka tisíců známých cDNA/oligonukleotidových sond**.

- **Princip:**

  1.  Izolace mRNA ze dvou srovnávaných vzorků (např. kontrola vs. nádorová tkáň).

  2.  Reverzní transkripce do cDNA za současného fluorescenčního značení rozdílnými fluorofory (např. kontrola = **Cy3 / zelená**, nádor = **Cy5 / červená**).

  3.  Smíchání a hybridizace cDNA na DNA čip.

  4.  Laserové skenování fluorescenčním skenerem (např. *InnoScan*) a počítačové odečtení poměru intenzit barev v jednotlivých spotech.

- **Využití:** Celogenomové profilování exprese tisíců genů současně (transkriptomika), diagnostika alelických variant a vyhledávání biomarkeru.

**D. qPCR s hydrolyzačními sondami (TaqMan)**

Metoda pro kvantitativní detekci amplifikace DNA v reálném čase.

- **Princip:**

  - Během anelace PCR nasedne mezi dva primery komplementární **TaqMan sonda** (s 5' fluoroforem a 3' zhášečem).

  - Při elongaci DNA polymeráza narazí na sondu a díky své **5' exonukleázové aktivitě** sondu odštěpí.

  - Oddělením fluoroforu od zhášeče dojde k uvolnění fluorescenčního signálu, jehož intenzita je **přímo úměrná množství vznikajícího PCR produktu** v daném cyklu.

### 💬 Tipy pro vědeckou debatu u kolokvia

1.  **Srovnání historických vs. moderních přístupů:** Při debatě o *Southern blotu* zdůrazni, že ačkoliv šlo o zakládající techniku genomiky (Nobelova cena pro Sir E. Southerna), v dnešní diagnostice je z důvodu pracnosti a potřeby velkého množství DNA 10–50 µg nahrazována **NGS (sekvenováním nové generace)** nebo **dropletovou digitální PCR (ddPCR)**.

2.  **Výhoda FISH v interfázi:** Na rozdíl od klasického karyotypování (které vyžaduje kultivaci buněk a zachycení v metafázi pomocí kolchicinu) umožňuje interfázní FISH analýzu nevazebných, nedělících se buněk (např. plodová voda, nádorové buňky), což zkracuje čas diagnostiky z týdnů na hodiny.

3.  **DNA Čipy vs. RNA-Seq:** U Microarrays zmíň, že umožňují detekovat pouze *předem známé sekvence* (sondy imobilizované na čipu), zatímco moderní **RNA-Seq** (sekvenování transkriptomu) dokáže odhalit i zcela nové transcripty, spřízněné isoformy a netranslatované RNA.

<!-- -->
