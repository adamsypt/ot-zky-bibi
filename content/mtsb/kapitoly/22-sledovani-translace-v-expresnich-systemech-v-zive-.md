# Sledování translace (v expresních systémech, v živé buňce, ….volné téma napříč všemi přednáškami)

### 1. Sledování translace v živé buňce v reálném čase (*In Vivo Single-Molecule Imaging*)

Klasické metody (jako Western blot) poskytují pouze statický snímek celkového množství proteinu. Moderní pokročilé techniky však umožňují vizualizovat **translaci jediné molekuly mRNA v živé buňce v reálném čase**:

- **Systém SunTag:**

  - **Princip:** Na N-konec sledovaného proteinu se zaklonuje sekvence obsahující násobné opakování (např. 24×) malého epitopového peptidu odvozeného z kvasinkového transkripčního faktoru **GCN4**.

  - **Detekce:** V buňce se současně exprimuje jednořetězcová protilátka (**scFv**) fúzovaná s fluorescenčním proteinem (např. GFP), která se specificky váže na tyto epitopy.

  - **Význam:** Jakmile ribozom začne translatovat mRNA, vznikající nascentní peptid okamžitě váže desítky molekul scFv-GFP. To vytváří masivní zesílení fluorescenčního signálu v místě translace.

- **Systém MoonTag:**

  - Obdobný systém využívající nanobodies (nbGFP) a specifické peptide tags k paralelnímu sledování translace různých proteinů.

- **FAST tag (*Fluorescence-Activating and Absorption-Shifting Tag*):**

  - Geneticky kódovaný malý proteinový tag (~14 kDa) odvozený od *photoactive yellow protein* (PYP).

  - Po reverzibilní vazbě na netoxický, membránově permeabilní fluorogen (deriváty HBR) vyzařuje silnou fluorescenci.

  - **Výhody:** Funguje v anaerobním prostředí, minimalizuje steerický vliv na funkci proteinu a umožňuje dynamické sledování lokalizace nově nasycených proteinů v živých buňkách.

- **Kombinace s RNA tagy:**

  - Pro kompletní obraz se sledování vznikajícího proteinu (SunTag/MoonTag) kombinuje se značěním samotné mRNA pomocí **MS2/MCP** nebo **PP7 tagů** (fágové RNA vlásenky vázající fluorescenční obalové proteiny).

### 2. Sledování translace a exprese v expresních a buněčných systémech

V buněčných kulturách a rekombinantních systémech se translace a transkripční aktivita sledují pomocí translačních a transkripčních fúzí:

- **Gene Reporter Assays (Reportérové testy):**

  - Sledují tvorbu enzymaticky aktivního nebo fluorescenčního **reportérového proteinu**.

  - **Přehled reportérů:** **Firefly / NanoLuc Luciferáza** (katalyzuje konverzi luciferinu za emise luminiscence), **GFP/RFP** (přímá fluorescence), **beta-galaktosidáza** (štěpí chromogenní substráty), nebo **GUS**.

  - *Využití:* Stanovení EC50 a IC50 u receptorových ligandů, sledování vlivu mutací na expresi a funkčnost proteinu.

- **Fágový displej (*Phage Display*):**

  - Technika vyvinutá G. P. Smithem (Nobelova cena), kdy je cizorodý gen vnořen do genu pro obalový protein bakteriofága.

  - Bakteriofág po translaci **"vystavuje" nový protein na svém povrchu**, což se využívá k přímé evoluci a selekci humánních monoklonálních protilátek (např. *Adalimumab*).

- **Molecular Pharming (Biopharming):**

  - Sledování a využití translace cizorodých proteinů v transgenních rostlinách či zvířatech (např. produkce protilátek ZMapp v tabáku nebo růstového hormonu rbST).

### 3. Analytické a proteomické metody studia translovaných proteinů

Po ukončení translace se proteiny identifikují a kvantifikují pomocí fyzikálně-chemických a imunologických metod:

- **Imunodetekce na Western Blottingu (WB):** Separace proteinů pomocí **SDS-PAGE** a jejich následný přenos na membránu, kde jsou detekováni pomocí specifických protilátek.

- **CellTiter-Fluor Assay:** Speciální fluorescenční esej měřící aktivitu specifických proteáz, které jsou translatovány a aktivní **pouze v živých metabolicky zdravých buňkách** (štěpení GF-dipeptidu uvolní kumarinový fluorofor).

- **Hmotnostní spektrometrie (MALDI-TOF MS) a Proteomika:** Umožňuje kompletní profily celého proteomu (souboru všech translovaných proteinů v buňce).

- **Atypická cytosolická translace mitochondriálních proteinů (mPACT pattern):**

  - Příklad z přednášek o atypických organelách: Protein **CYTB-187AA** je kódován v mitochondriální DNA, ale jeho transkript je exportován a **translatován cytosolickými ribozomy** podle standardního genetického kódu (místo mitochondriálního).

### 4. Specifika genetického kódu a terapeutické zásahy do translace

Sledování translace naráží na zajímavé evoluční výjimky a možnosti klinické léčby:

- **Odchylky v genetickém kódu (*Stop-to-sense reassignments*):**

  - U parazitické prvoky *Blastocrithidia nonstop* dochází k přerazení stop kodonů (UAG a UAA) na kódování glutamátu díky unikátním tRNA a mutaci v uvolňovacím faktoru **eRF1**.

- **Léčba nemocí způsobených předčasnými STOP kodony (PTC):**

  - Přibližně **11 % genetických onemocnění člověka** je způsobeno nonsense mutací vytvářející předčasný STOP kodon (PTC), což vede k předčasnému ukončení translace a degradaci mRNA.

  - **Terapeutický přístup:** Vývoj speciálních **suppressorových tRNA** nebo molekul (např. *Ataluren*), které ovlivňují uvolňovací faktory ribozomu a umožňují "přeskočení" PTC místa, čímž obnovují syntézu plnodélkového proteinu.

**Přehledový souhrn metod do diskuse u kolokvia:**

![](img/image21.png)
