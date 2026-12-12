# Chemiluminiscence/ bioluminiscence. Princip, použití

### 1. Fyzikálně-chemická podstata a definice

Luminiscence je obecně definována jako spontánní vyzařování světla tělesem, které představuje přebytek nad jeho teplotním zářením a u kterého jsou excitace a emise odděleny přechodovými ději a energetickými stavy.

- **Chemiluminiscence:** Emise světelného záření vyvolaná **exotermickou chemickou reakcí**. Uvolněná chemická energie způsobuje přechod reakčního produktu do elektronově excitovaného stavu, ze kterého se vrací do základního stavu za vyzáření fotonu, **obvykle bez vyzařování tepla** (tzv. „studené světlo“).

- **Bioluminiscence:** Bionatativní forma chemiluminiscence – jedná se o **enzymaticky katalyzovanou chemiluminiscenci probíhající v živých organismech**.

### 2. Molekulární mechanismus bioluminiscence

Na rozdíl od fotoluminiscence (fluorescence/fosforescence), která vyžaduje k excitaci fotony vnějšího světla, je budící energií bioluminiscence přímo chemická vazebná energie uvolněná při enzymatické reakci.

**A. Základní reakční schéma:**

![](img/image3.png)

- **Luciferin:** Nízkomolekulární substrát podléhající oxidaci.

- **Luciferáza:** Enzym katalyzující oxidaci luciferinu molekulárním kyslíkem O2.

- **Kofaktory:** V závislosti na typu organismu a enzymu figurují v reakci další pomocné kofaktory – **ATP**, **NADPH** nebo divalentní kationty **Ca2+**.

- **Vlastnosti reakce:** Reakce vykazuje extrémně **vysoké kvantové výtěžky** (u enzymatických systémů i přes 90 %). V přírodě probíhá intracelulárně nebo extracelulárně (sekrece ze specializovaných žláz).

**B. Konkrétní modelové systémy z přednášek:**

1.  **Ostracod (*Cypridina hilgendorfii*):**

    - *Cypridina luciferin* podléhá v přítomnosti *Cypridina luciferázy* a O2 oxidaci na oxyluciferin za současného uvolnění CO2 a modrého světla. *(Historický význam: O. Shimomura krystalizoval luciferin z Cypridiny v koncentrované HCl).*

2.  **Medúza (*Aequorea victoria*):**

    - Obsahuje photoprotein **Aequorin**, který má kovalentně navázaný chromofor *coelenterazin*. Po navázání iontů **Ca2+** podléhá Aequorin intramolecularní reakci, rozpadá se na coelenteramid, CO2 a uvolňuje modré světlo (465 nm). V živé medúze se tato energie bezradiačně přenáší na GFP, který emituje zelené světlo.

### 3. Praktické využití chemiluminiscence a bioluminiscence v MTSB

**A. Gene Reporter Assays (Reporterové eseje)**

Metoda určená k monitorování transkripční aktivity promotorů, interakce promotorů s transkripčními faktory a sledování intramolekulárních signálních drah.

- **Principiální postup:**

  1.  Do buněčného modelu se vpraví **reportérový plasmid** (např. *p3A4-Luc*), ve kterém je gen pro luciferázu (*Firefly luciferase*) zařazen pod promotor studovaného genu (např. promotor pro *CYP3A4*).

  2.  Spolu s ním se často kotransfikuje **expresní plasmid** (např. *pSG5-hPXR*) nesoucí cDNA pro transkripční faktor (např. jaderný receptor PXR).

  3.  Po přídavku induktoru/léčiva a následném přidání **luciferinu** do buněčného extraktu katalyzuje nasycená luciferáza konverzi luciferinu za vyzáření luminiscenčního signálu.

  4.  Intenzita naměřené luminiscence je **přímo úměrná míře transkripční aktivace promotoru**.

**B. Sledování viability buněk v reálném čase (RealTime-Glo MT Assay)**

Bioluminiscenční esej určená k měření metabolické aktivity a životaschopnosti buněk v 2D i 3D kulturách bez jejich zničení.

- **Principiální postup:**

  1.  Do kultivačního média se přidá chemicky modifikovaný pro-substrát **pro-furimazin** a enzym **NanoLuc luciferáza**.

  2.  Pro-furimazin je buněčně permeabilní a proniká do živých buněk, kde jej redukční ekvivalenty (NADH/NADPH) živých buněk redukují na **furimazin**.

  3.  Redukovaný furimazin vyrazí z buňky zpět do kultivačního média, kde je okamžitě zpracován NanoLuc luciferázou za vzniku bioluminiscenčního záření.

- **Výhody:** Vysoká citlivost (detekuje méně než 10 buněk), esej **neovlivňuje viabilitu buněk** a umožňuje **kontinuální měření signálu až po dobu 72 hodin** z jedné jamky.

**C. Detekce proteinů na Western Blottingu (Chemiluminiscenční detekce)**

- Po elektroforetickém přenosu proteinů na membránu a navázání sekundární protilátky konjugované s enzymem **křenovou peroxidázou (HRP)** se přidá chemiluminiscenční substrát (deriváty **luminolu** a peroxidu vodíku).

- HRP katalyzuje oxidaci luminolu, což vede k emisi světelného signálu zachytitelného na RTG film nebo CCD kamerou.

**D. BRET (*Bioluminescence Resonance Energy Transfer*)**

- Obdoba FRET, kde je donorový fluorofor nahrazen **bioluminiscenčním enzymem (luciferázou)**.

- Při těsné blízkosti přenáší luciferáza po přídavku substrátu svou energii bezradiačně na akceptorový fluorescenční protein (např. YFP).

- **Hlavní výhoda:** Jelikož systém **nevyžaduje vnější osvícení vzorku**, kompletně odpadá autofluorescence pozadí a photobleaching.

**E. Kriminalistika a diagnostika**

- **Luminolový test:** Chemiluminiscenční reakce luminolu s peroxidem vodíku katalyzovaná železem Fe2+v hemoglobinu slouží k detekci stop krve na místě činu.

### 💬 Klíčové body pro vědeckou debatu u kolokvia

1.  **Chemiluminiscence vs. Fluorescence (Senzitivita a pozadí):** Při debatě zdůrazni, že chemiluminiscence/bioluminiscence dosahuje **výrazně vyšší citlivosti a nižšího limitu detekce než fluorescence**. Důvodem je absence vnějšího excitačního světelného zdroje – nevzniká žádná autofluorescence biologického materiálu ani rozptýlené světlo, takže pozadí (noise) je prakticky nulové.

2.  **Přínos RealTime-Glo oproti end-point esejím (MTT/Resazurin):** Zatímco MTT test vyžaduje lýzi buněk a solubilizaci formazanových krystalů v DMSO (jde o lytický end-point assay), bioluminiscenční esej **RealTime-Glo MT** využívá netoxický pro-substrát, což umožňuje **kinetické kontinuální sledování cytotoxicity na stejných buňkách v čase (až 72 h)**.

3.  **Význam objasnění struktury Aequorinu a GFP:** Můžeš zmínit O. Shimomuru, který ukázal, že Aequorin je photoprotein uvolňující světlo po vazbě Ca2+, přičemž v přírodě předává energii na GFP přes BRET/FRET mechanizmy.

<!-- -->
