# Crispr/Cas9 systém, princip a modifikace sytému (použití – nickázy, deaktivované Cas nukleázy)

### 1. Základní princip kanonického systému CRISPR/Cas9

Systém CRISPR/Cas9 v původní formě funguje jako RNA-naváděná endonukleáza, která vytváří dvouřetězcové zlomy (DSB) na konkrétním místě v genomu:

- **Složky komplexu:**

  1.  **Cas9 nukleáza:** *Dual-RNA-guided dsDNA endonuclease* obsahující **dvě štěpné katalytické domény**: **HNH** (štěpí vlákno komplementární k gRNA) a **RuvC** (štěpí nekomplementární vlákno).

  2.  **sgRNA (*single guide RNA*):** Syntetická fúze **crRNA** (obsahuje 20-nt naváděcí sekvenci) a **tracrRNA** (tvoří lešení pro vazbu Cas9).

  3.  **PAM motiv (*Protospacer-Adjacent Motif*):** Krátká rozpoznávací sekvence (u *Sp*Cas9 motiv **NGG**) v těsné blízkosti cíle, bez níž ke štěpení nedojde.

- **Reparační důsledky po vyvolání DSB:**

  - **NHEJ (*Non-Homologous End Joining*):** Náchylné k chybám, zavádí inzerce/delece (indely) → posun čtecího rámce → **genový knockout**.

  - **HDR (*Homology-Directed Repair*):** Přesná oprava za přítomnosti donorní DNA → **přesný knock-in** neboli oprava mutace.

### 2. Modifikace systému I: Cas9 Nickázy (nCas9)

Aktivní Cas9 způsobuje DSB, což nese riziko nežádoucích chromozomálních reorganizací a mimocílového štěpení (*off-target cleavage*). Proto byly vyvinuty **nickázy (nCas9)**.

- **Princip:** Inaktivací jedné ze dvou katalytických domén (např. mutace D10A v RuvC doméně) vznikne enzym, který **štěpí pouze jediné vlákno DNA** (vytváří tzv. *nick* / jednovláknový zlom).

- **Hlavní využití a technologie založené na nCas9:**

  1.  **Dual-Nickase systém (Párová nickáza):** Použití dvou nCas9 se dvěma sgRNA na protilehlých vláknech DNA. DSB vznikne pouze při současném nasednutí obou nickáz blízko sebe, což **dramaticky snižuje off-target efekty**.

  2.  **Base Editors (Editory bází):** Fúze **nCas9 s deaminázovým enzymem** (např. cytidin deaminázou). Umožňuje přímou konverzi jedné báze na jinou (např. C → U → T) bez nutnosti vytvářet dvouřetězcové zlomy.

  3.  **Prime Editors:** Fúze **nCas9 s reverzní transkriptázou (RT)** využívající speciální **pegRNA** (obsahuje RT templát i místo pro vazbu primeru). Umožňuje precizní inzerce, delece i jakékoliv substituce bez zlomů obou vláken.

### 3. Modifikace systému II: Deaktivovaná Cas nukleáza (dCas9 / "Mrtvá Cas9")

- **Princip:** Vnesením bodových mutací do **obou katalytických domén** (HNH i RuvC) vznikne katalyticky neaktivní **dCas9**.

- **Vlastnosti:** dCas9 **ztrácí schopnost štěpit DNA**, ale díky gRNA si zachovává **vysokou schopnost specificky se vázat na zvolené místo v genomu**. Slouží jako univerzální doručovací platforma pro různé efektorové domény.

**Hlavní aplikace dCas9:**

1.  **Transkripční modulace (CRISPRi a CRISPRa):**

    - **CRISPRi (*CRISPR interference*):** dCas9 fúzovaný s transkripčním represorem (např. **KRAB doménou**) blokuje vazbu polymerázy a reverzibilně potlačuje transkripci genu bez změny DNA sekvence.

    - **CRISPRa (*CRISPR activation*):** dCas9 fúzovaný s transkripčním aktivátorem (např. **VP64**, VPR, SAM) cílí na promotor a vysoce zvyšuje transkripci daného genu.

2.  **Epigenetická editace (*Epigenome Editing*):**

    - dCas9 je fúzován s enzymy modifikujícími epigenetické značky:

      - **Změna metylace DNA:** Fúze s metyltransferázou (**DNMT3A**) potlačuje expresi; fúze s demetylázou (**Tet1**) aktivuje expresi.

      - **Modifikace histonů:** Fúze s histonacetyltransferázou (**p300**) způsobí acetylaci histonů a uvolnění chromatinu.

    - *Výhoda:* Mění pouze "čtení" genetické informace (značky na DNA a histonech), což je potencionálně vratné a přenáší se do dceřiných buněk bez zásahu do sekvence bazí.

3.  **CRISPR Imaging (Zobrazení genomických lokusů):**

    - dCas9 je fúzován s **fluorescenčními proteiny** (GFP, BFP apod.).

    - Umožňuje přímé sledování struktury chromatinu, dynamiky a lokalizace konkrétních genových lokusů v živých buňkách v reálném čase pod mikroskopem.

**Přehledové srovnání variant Cas9 u kolokvia:**

![](img/image20.png)
