# Crispr/Cas9 systém, jeho složky a vnesení do buňky

### 1. Složky systému CRISPR/Cas9

Systém CRISPR/Cas9 je z hlediska molekulární struktury složen z enzymatické (proteinové) částice a naváděcí RNA složky:

1.  **Cas9 nukleáza (*dual-RNA-guided dsDNA endonuclease*):**

    - Enzym, jehož aktivní forma způsobuje dvouřetězcové zlomy (DSB) v cílové DNA.

    - Obsahuje **dvě štěpné katalytické domény**:

      - **HNH doménu** (štěpí vlákno DNA komplementární k naváděcí RNA).

      - **RuvC doménu** (štěpí nekomplementární vlákno DNA).

2.  **crRNA (*CRISPR RNA*):**

    - Obsahuje specifickou naváděcí sekvenci (tzv. *spacer*, typicky o délce 20 nukleotidů), která hybridizuje s komplementární cílovou sekvencí v genomu.

3.  **tracrRNA (*trans-activating crRNA*):**

    - Transaktivační RNA, která se páruje s crRNA a tvoří strukturu nezbytnou pro vazbu a aktivaci proteinu Cas9.

4.  **sgRNA (*single guide RNA* / gRNA):**

    - V laboratorní praxi a genetickém inženýrství se obvykle využívá **umělá chimerická molekula sgRNA**, která vznikla fúzí crRNA a tracrRNA do jednoho kontinuálního řetězce.

5.  **PAM motiv (*Protospacer-Adjacent Motif*):**

    - Krátká rozpoznávací sekvence v cílové cizorodé/genomické DNA (u standardní *Sp*Cas9 jde o motiv **NGG**).

    - Přítomnost PAM motivu v těsné blízkosti cílového místa je nezbytná pro rozpoznání a aktivaci štěpné aktivity Cas9.

### 2. Formy a metody vnesení (doručení) CRISPR/Cas9 do buňky

Systém CRISPR/Cas9 lze do buněk vpravit v několika různých **molekulárních formách** a pomocí odlišných **doručovacích technik**:

**A. Molekulární formy doručení**

1.  **Plasmidová DNA:**

    - Celý systém (gen pro Cas9 nukleázu i sgRNA lešení pod příslušnými promotory) může být kódován a doručen z **jediného plasmidového vektoru**.

2.  **mRNA + sgRNA:**

    - Do buňky se vnáší mRNA kódující protein Cas9 spolu se syntetickou sgRNA.

3.  **RNP komplex (*Ribonucleoprotein*):**

    - Připravený kompletní komplex rekombinantního proteinu **Cas9 a syntetické sgRNA** smíchaný *in vitro* před samotným vnesením do buňky.

**B. Techniky doručení do buněk (*Delivery Systems*)**

- **Elektroporace / Nucleofection:**

  - Vysoce účinná fyzikální metoda využívající elektrické pulzy, ideální zejména pro přímé doručení **RNP komplexů** nebo **mRNA** přímo do cytosolu či jádra.

- **Lipofekce / Lipidové nanočástice (LNPs):**

  - Enkapsulace plasmidové DNA, mRNA nebo sgRNA do lipidových nanočástic či lipozómů, které fúzují s membránou nebo vstupují endocytózou.

- **Virální vektory (Transdukce):**

  - Využití rekombinantních virů (**Lentiviry**, **AAV** – adeno-asociované viry) pro stabilní či vysoko-účinnou transfekci i u těžko dostupných a nedělících se buněk.

- **Další pokročilé nosiče:**

  - Využití **zlatých nanočástic** (*golden nanoparticles*), **extracelulárních vezikul** neboli exozómů.

### 💬 Tipy pro vědeckou debatu u kolokvia

- **Srovnání doručovaných forem (Plasmid vs. RNP):**

  - Při doručení ve formě **plasmidové DNA** dochází v buňce k dlouhodobé expresi Cas9, což zvyšuje riziko nežádoucích mimocílových zlomů (*off-target cleavage*).

  - Doručení ve formě **RNP komplexu** (např. elektroporací) zajišťuje okamžitý účinek a rychlé odbourání proteinu Cas9 v buňce, což dramaticky **zvyšuje specifitu a snižuje off-target efekty**.

- **Využití AAV vektorů *in vivo*:**

  - Pro *in vivo* genovou terapii se často volí **AAV viry**, které však mají limitovanou kapacitu balení (~4,5 kb), což vyžaduje použití kompaktnějších orthologů Cas9 (např. *Sa*Cas9 z *Staphylococcus aureus*).
