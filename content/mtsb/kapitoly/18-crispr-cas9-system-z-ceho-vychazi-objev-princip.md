# Crispr/Cas9 systém (z čeho vychází objev + princip)

### 1. Z čeho vychází objev (Původ a historie)

- **Přirozený biologický původ:** Systém CRISPR (*Clustered Regularly-Interspaced Short Palindromic Repeats*) představuje **adaptivní (získaný) imunitní systém prokaryot** (bakterií a archeí), který je chránil před opakovanou infekcí fágů a cizorodých plazmidů.

- **Historické milníky objevu:**

  - **1987 (Yoshizumi Ishino):** Poprvé zaznamenal nahromadění neobvyklých repetitivních sekvencí v genomu *E. coli*.

  - **1993:** Zjištěno, že se tyto repetice vyskytují u 40 % bakterií a 90 % archeí.

  - **2002:** Poprvé oficiálně použit název **CRISPR** a popsaná genetická struktura lokusu v sousedství operonu pro *cas* geny.

  - **2005:** Zjištěna klíčová podobnost sekvencí mezerníků (*spacers*) v CRISPRu s mobilními genetickými elementy fágů a plazmidů.

  - **2007 (P. Horvath & R. Barrangou):** Experimentálně dokázáno, že CRISPR funguje jako bakteriální imunitní systém.

  - **2012 (E. Charpentier & J. Doudna, ve spolupráci s M. Jínkem):** Zjednodušili dvoudílnou RNA na **sgRNA** a poprvé navrhli programovatelné využití Cas9 jako univerzálních molekulárních nůžek pro editaci genomu (oceněno **Nobelovou cenou za chemii 2020**).

### 2. Přirozený mechanismus u bakterií (3 fáze)

1.  **Fáze adaptace (Acquisition):** Při vstupu fágové DNA do bakterie enzymy Cas1–Cas2 vyříznou ústřižek cizí DNA a začlení jej jako nový **mezerník (*spacer*)** do CRISPR lokusu mezi opakující se repetice.

2.  **Fáze exprese (Biogenesis):** Transkripcí CRISPR lokusu vzniká dlouhá **pre-crRNA**, která je spolu s **tracrRNA** enzymaticky zpracována na zralé **crRNA**.

3.  **Fáze interference:** crRNA a tracrRNA vytvoří komplex s endonukleázou Cas9, navedou ji na komplementární cizorodou DNA a provedou její rozštěpení a degradaci.

### 3. Molekulární princip technologie v laboratorní praxi

Pro účely editace genomu byl systém zjednodušen do dvou základních složek:

![](img/image18.png)![](img/image19.png)

1.  **Endonukleáza Cas9:** *Dual-RNA-guided dsDNA endonukleáza* nesoucí dvě katalytické štěpné domény: **HNH** (štěpí komplementární vlákno) a **RuvC** (štěpí nekomplementární vlákno).

2.  **sgRNA (*single-guide RNA* neboli gRNA):** Chimerická umělá molekula vzniklá fúzí crRNA (obsahuje 20-nt naváděcí sekvenci komplementární k cíli) a tracrRNA (která tvoří strukturu pro vazbu Cas9).

3.  **PAM motiv (*Protospacer-Adjacent Motif*):** Krátký rozpoznávací motiv v cílové DNA (u standardní *Sp*Cas9 jde o sekvenci **NGG**). Cas9 rozezná cíl a provede dvouřetězcový zlom (DSB) pouze v těsné blízkosti PAM motivu.

### 4. Důsledky vzniku zlomu v buňce

Po vyvolání DSB začne buňka zlom opravovat:

- **NHEJ (Nehomologní spojování konců):** Náchylné k chybám → zavádí inzerce/delece (indely) → posun čtecího rámce → **genový knockout**.

- **HDR (Homologní rekombinace s dodanou donorní DNA):** Přesná oprava → vložení sekvence neboli **genový knock-in**.
