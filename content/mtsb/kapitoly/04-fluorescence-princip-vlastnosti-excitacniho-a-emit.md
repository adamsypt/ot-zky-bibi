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

### 3. Přehled metod využívajících fluorescenci (přehled – detaily v dalších otázkách)

- **FISH** – značené DNA sondy na chromozomech; detekce aberací (trisomie 21, translokace). *(detailně → ot. 6)*
- **qPCR s TaqMan sondou** – 5' exonukleáza Taq odštěpí fluorofor od zhášeče, signál v reálném čase. *(→ ot. 6)*
- **DNA microarrays** – exprese tisíců genů současně, kanály Cy3/Cy5.
- **FRET** – bezradiační přenos energie donor→akceptor na <10 nm; měří interakce a konformace. *(→ ot. 5)*
- **FRAP** – lokální vybělení a měření obnovy fluorescence; difúze a mobilita proteinů. *(→ ot. 5)*
- **Viabilitní eseje** – resazurin→resorufin, CellTiter-Fluor. *(→ ot. 11)*
- **Membránový potenciál mitochondrií** – sondy JC-1, TMRM, Rhodamin 123. *(→ ot. 3)*
- **Vitální barvení DNA** – Hoechst 33258 / DAPI (jádro, cyklus, detekce mykoplazmat).

**Tip ke kolokviu:** rozlišuj **organická barviva** (FITC, Alexa – podléhají photobleachingu), **GFP tagy** (genetická fúze, vyžadují O2) a **kvantové tečky** (anorganické, fotostabilní, barva dle velikosti).
