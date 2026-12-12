# Fluorescence, princip (vlastnosti excitačního a emitovaného záření). Typy přístrojů/ metody využívající fluorescenci

### 1. Fyzikální princip fluorescence a vlastnosti záření

**Fluorescence** je podtypem fotoluminiscence – jedná se o vyzařování světla atomem či molekulou (fluoroforem) po předchozím pohlcení (absorpci) elektromagnetického záření.

**A. Třífázový proces excitace a emise (Jablonského diagram)**

1.  **Absorpce (Excitace):** Foton excitačního záření dodá energii, která způsobí přechod elektronu ze základního stavu S0 do vyššího excitačního stavu S1 nebo S2 během velmi krátkého času 10<sup>-15</sup> s

2.  **Nezářivý přechod (Vibrační relaxace):** Elektron ve stavu S1 podléhá vnitřní konverzi a vibrační relaxaci na nejnižší vibrační hladinu stavu S1.Při tomto ději se část získané energie vyzáří ve formě **tepla** do okolního prostředí.

3.  **Emise:** Elektron se vrací ze stavu S1 zpět do základního stavu S0 za vyzáření fotonu fluorescenčního záření 10<sup>9</sup> až 10<sup>-8</sup> s.

**B. Srovnání excitačního a emitovaného záření**

![](img/image2.png)

- **Stokesův zákon:** Vlnová délka emitovaného fluorescenčního záření je vždy větší nebo rovna vlnové délce záření excitačního λ<sub>ex</sub> < λ<sub>em</sub>

- **Stokesův posuv (Stokes shift):** Spektrální rozdíl (v nm) mezi maximem excitačního spektra a maximem emisního spektra. Dostatečně velký Stokesův posuv je kritický pro technické oddělení excitačního světla od emitovaného pomocí filtrových kostek v přístrojích.

- **Photobleaching (Fotostříkání / Fotorozpad):** Ireverzibilní chemické poškození struktury fluoroforu v důsledku opakované excitace za přítomnosti kyslíku, což vede ke ztrátě schopnosti vyzařovat fluorescenci.

### 2. Typy přístrojů využívajících fluorescenci

V laboratorní praxi MTSB se setkáváme s několika klíčovými typy fluorescenčních přístrojů:

1.  **Fluorescenční / Epifluorescenční mikroskop:**

Excitační světlo (ze rtutové výbojky HBO, LED nebo laseru) prochází excitačním filtrem, odráží se od **dikroického zrcadla** přes objektiv na vzorek. Emitovaná fluorescence o delší vlnové délce projde objektivem, dikroickým zrcadlem a emisním (bariérovým) filtrem do okuláru či CCD/sCMOS kamery.

2.  **Konfokální laserový skenovací mikroskop (CLSM):**

Využívá **bodovou laserovou excitaci** a **pinhole (detekční clonu)** umístěnou v konfokální rovině. Pinhole blokuje světlo vycházející z rovin mimo rovinu zaostření (out-of-focus light), což umožňuje vytvářet tenké optické řezy a 3D rekonstrukce buněk.

3.  **Průtokový cytometr a FACS (*Fluorescence-Activated Cell Sorting*):**

Přístroj provádějící multiparametrickou analýzu chemických a fyzikálních vlastností jednotlivých buněk unášených v proudu kapaliny při průchodu laserovým paprskem. Měří přímý rozptyl (FSC – velikost), boční rozptyl (SSC – granularita) a fluorescenční emise ze značených protilátek či sond. FACS navíc umožňuje fyzické třídění živých buněk do zkumavek na základě náboje.

4.  **Spektrofluorimetr a čtečka mikrotransplantačních destiček (Plate reader):**

Přístroje (např. *Tecan Infinite*) určené pro kvantitativní vysokokapacitní měření intenzity fluorescence, excitačních/emisních spekter nebo doby života emise v 96/384-jamkových destičkách.

5.  **Skener microarrays (DNA/proteinových čipů):**

Laserový skener (např. *InnoScan*) vybavený optikou s vysokým rozlišením pro detekci dvou nebo více fluorescenčních kanálů (nejčastěji **Cy3** a **Cy5**) na skleněných čipech pro celogenomové profilování exprese.

### 3. Přehled metod využívajících fluorescenci v MTSB

Fluorescenční metody tvoří základ moderní buněčné biologie a diagnostiky:

**A. Hybridizační metody a genomika**

- **FISH (Fluorescenční hybridizace *in situ*):** Využívá fluorescenčně značené DNA sondy komplementární k cílovým sekvencím na chromozomech. Slouží k identifikaci chromozomálních aberací (např. trisomie 21 u Downova syndromu, translokace v onkologii) v interfázních jádrech i metafázních chromozomech.

- **qPCR s TaqMan hydrolyzačními sondami:** Dvojitě značené oligonukleotidové sondy se zhášečem (quencher) na 3' konci a fluoroforem na 5' konci. Při syntéze nového vlákna 5' exonukleázová aktivita Taq polymerázy odštěpí fluorofor od zhášeče, čímž vznikne fluorescenční signál úměrný množství amplifikované DNA v reálném čase.

- **DNA Microarrays:** Sledování exprese tisíců genů současně hybridizací fluorescenčně značené cDNA na DNA čip.

**B. Sledování molecular dynamiky a interakcí**

- **FRET (Förstrův rezonanční přenos energie):** Bezradiační přenos energie z donorového fluoroforu na akceptorový při jejich těsné blízkosti (\<10 nm) a překryvu emisního spektra donoru s absorpčním spektrem akceptoru. Slouží ke studiu protein-proteinových interakcí, protein-DNA interakcí a konformačních změn biosenzorů.

- **TR-FRET (Time-Resolved FRET):** Kombinuje FRET s dlouhožijícími fluorofory (cheláty lanthanoidů, např. Terbium). Měření probíhá s časovým zpožděním po excitačním pulzu, což kompletně **potlačí krátocekou autofluorescenci pozadí** vzorku.

- **FRAP (*Fluorescence Recovery After Photobleaching*):** Místní vybělení (photobleaching) označené oblasti buňky intenzivním laserovým paprskem a následné měření rychlosti obnovy fluorescence v této oblasti. Slouží k určení difúzního koeficientu a mebránové mobility proteinů (např. GTPázy **Rab5a** na endozomech).

**C. Buněčné eseje, cytotoxicita a funkcionalita**

- **Detekce viability buněk metabolickou redukcí (Resazurin / AlamarBlue):** Modrý neflluoreskující resazurin je redukován závisle na NADH/NADPH v živých buňkách na růžový **resorufin**, který silně fluoreskuje 560<sub>Ex</sub>/590<sub>Em</sub> nm.

- **CellTiter-Fluor Assay:** Detekuje živé buňky pomocí permeability substrátu GF-AFC. Specifické proteázy živých buněk odštěpí GF dipeptid (zhášeč) a uvolní aminofluorkumarin, jehož fluorescence 380–400<sub>Ex</sub>/505<sub>Em</sub> nm značí počet živých buněk.

- **Měření mitochondriálního membránového potenciálu (**Δψ**):** Lipofilní kationtové sondy akumulované v matrici funkčních mitochondrií úměrně potenciálu (-150 mV).

  - **JC-1:** V depolarizovaných mitochondriích zůstává jako monomer (zelená fluorescence); v hyperpolarizovaných tvoří **J-agregáty** (červená fluorescence).

  - **TMRM / TMRE / Rhodamin 123:** Kvantitativní lipofilní sondy pro cytometrii a mikroskopii.

- **Vitální barvení DNA a kontrola kontaminace:** Využití bisbenzimidových barviv **Hoechst 33258 / 34580** (permeabilních pro živé buňky) nebo DAPI k detekci buněčného jádra, cyklu či kontaminace kultur **mycoplasmami**.

**Klíčový bod pro diskusi u kolokvia:**

Při debatě o limitech a výběru fluoroforů je skvělé zdůraznit rozdíl mezi **organickými barvivy** (FITC, Alexa Fluor), **biologickými GFP tagy** a **anorganickými Kvantovými tečkami (Quantum Dots)**. Zatímco organické fluorofory podléhají fotostříkání a GFP vyžaduje k zrání kyslík, Kvantové tečky díky efektu kvantového uvěznění nabízejí extrémní odolnost vůči photobleachingu a širokou excitaci s úzkou emisí odvislou od jejich fyzické velikosti (2–10 nm).
