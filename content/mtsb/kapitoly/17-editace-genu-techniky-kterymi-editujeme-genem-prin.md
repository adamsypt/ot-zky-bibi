# Editace genu (techniky, kterými editujeme genem, princip + typy reparací, Fok1 nukleáza)

### 1. Podstata a princip editace genomu

Editace genomu představuje technologii, jejímž účelem je **přesná změna sekvence DNA na konkrétním, předem zvoleném cílovém místě v genomu**.

Základním principem většiny klasických editačních technologií je:

1.  **Cílené vyvolání dvouřetězcového zlomu DNA (DSB – *Double-Strand Break*)** pomocí programovatelné endonukleázy.

2.  **Aktivace přirozených reparačních mechanismů buňky**, které zlom opraví, přičemž dojde k vytvoření knockoutu nebo k vložení/opravě sekvence.

### 2. Přehled hlavních editačních technik (Nukleáz)

Editační nástroje se dělí podle toho, jakým způsobem rozeznávají cílovou sekvenci DNA (zda pomocí **proteinového modulu** nebo **naváděcí RNA**) .

**A. ZFNs (*Zinc Finger Nucleases* – Nukleázy se zinkovými prsty)**

- **Historie:** Reprezentují 1. generaci programovatelných nukleáz .

- **Rozpoznávací modul:** Tvořen doménami **zinkových prstů** (*zinc fingers*), kde každý samostatný modul rozpoznává **3 bp** cílové sekvence DNA .

- **Štěpící modul:** Katalytická doména restrikční endonukleázy **FokI** .

- **Vlastnosti a limity:** Relativně nižší rozlišení a specifita; konstrukce nových proteinových domén pro každý nový cílový gen byla technicky i finančně extrémně náročná .

**B. TALENs (*TAL Effector Nucleases*)**

- **Rozpoznávací modul:** Odvozen z proteinů řady TAL (*Transcription Activator-Like*) patogenních bakterií *Xanthomonas* . Každý opakovací modul rozpoznává přesně **1 bp** cílové sekvence .

- **Štěpící modul:** Katalytická doména restrikční endonukleázy **FokI** .

- **Vlastnosti:** Vyšší rozlišení (1 bp na modul), vyšší specifita a nižší buněčná toxicita než u ZFNs .

**C. CRISPR-Cas9 (a Cas12a) – RNA-guided endonukleázy**

- **Rozpoznávací modul:** Syntetická naváděcí RNA (**sgRNA / gRNA**), která vznikla chimerickou fúzí **crRNA** (obsahuje 20-nt spacer komplementární k cíli) a **tracrRNA** (transaktivační RNA tvořící lešení pro vazbu Cas9).

- **Štěpící modul:** Samotný protein **Cas9**, který nese dvě katalytické nuclease domény: **HNH** (štěpí vlákno komplementární k gRNA) a **RuvC** (štěpí nekomplementární vlákno).

- **PAM motiv (*Protospacer-Adjacent Motif*):** Cas9 rozpozná a rozštěpí DNA pouze v přítomnosti krátkého sousedního motivu (u *Sp*Cas9 jde o sekvenci **NGG**).

- **Výhoda:** Cílení se mění pouze syntézou nové 20-nt sekvence v gRNA bez nutnosti komplikovaného proteinového inženýrství.

### 3. Restrikční endonukleáza FokI a její klíčová role

Restrikční enzym **FokI** (izolovaný z bakterie *Flavobacterium okeanokoites*) hraje zásadní roli v konstrukci ZFNs a TALENs:

- **Požadavek na dimerizaci:** Samotná štěpná doména FokI vystupuje jako monomer, který **samostatně nemá schopnost rozštěpit dsDNA** . K vyvolání dvouřetězcového zlomu (DSB) je nezbytná **dimerizace dvou domén FokI** .

- **Konstrukce v praxi:** ZFN i TALEN se proto do buňky vnášejí vždy jako **pár dvou enzymů** (Left a Right TALEN / ZFN), které nasednou na protilehlá vlákna DNA v přesně definované vzdálenosti (tzv. *spacer* o délce 12–13 bp u TALENs a 5–6 bp u ZFNs) .

- **Význam pro specifitu:** Dimerizační požadavek FokI funguje jako bezpečnostní pojistka – pokud se jeden monomer naváže nespecificky (off-target), ke štěpení nedojde, protože chybí druhý monomer do páru .

### 4. Typy buněčných reparačních drah po zavedení DSB

Jakmile nukleáza (ZFN, TALEN nebo Cas9) vyvolá v genomu dvouřetězcový zlom (DSB), buňka jej začne okamžitě opravovat dvěma základními dráhami:

![](img/image16.png)![](img/image17.png)

**A. NHEJ (*Non-Homologous End Joining* – Nehomologní spojování konců)**

- **Mechanismus:** Přirozená, v buňce dominantní reparační dráha, která negramotně spojí ulomené konce DNA bez použití homologní šablony.

- **Vlastnost:** Je náchylná k chybám (*error-prone*).

- **Důsledek:** V místě zlomu často dochází ke ztrátě nebo přídavku několika bazí (tzv. **indely** – *insertions/deletions*).

- **Využití:** Pokud indel způsobí posun čtecího rámce (*frameshift*) a tvorbu předčasného stop kodonu (PTC), dochází k funkčnímu **genovému knockoutu** (ztrátě funkce proteinu).

**B. HDR / HR (*Homology-Directed Repair / Homologous Recombination* – Homologní rekombinace)**

- **Mechanismus:** Přesná reparační dráha, která probíhá primárně v S/G2 fázi buněčného cyklu a vyžaduje přítomnost **donorní DNA šablony s homologními rameny**.

- **Vlastnost:** Bezchybná, vysoce precizní oprava.

- **Využití:** Pokud se do buňky spolu s editační nukleázou dodá syntetická donorní DNA (plasmid neboli ssODN), buňka ji použije jako matrici pro opravu. To umožňuje **genový knock-in** (cílené vložení nového genu či tagu) nebo **přesnou korekci patogenní bodové mutace**.

### 5. Pokročilé editační přístupy bez tvorby DSB

Jelikož klasické vytváření DSB nese riziko chromozomálních reorganizací, moderní molekulární biologie využívá varianty založené na upravené **Cas9 nickáze (nCas9)** nebo katalyticky inaktivované **"mrtvé" dCas9**:

- **Base Editors (Editory bází):** Fúze nCas9 s cytidin/adenosin deaminázou umožňuje přímou konverzi báze (C na T nebo A na G) bez vzniku DSB.

- **Prime Editors:** Fúze nCas9 s reverzní transkriptázou (RT) a speciální **pegRNA** zprostředkovává precizní inzerce, delece či substituce bez zlomů obou vláken.

- **Transkripční a epigenetické modulátory (dCas9):** Fúze dCas9 s transkripčními aktivátory (**CRISPRa** – VP64), represory (**CRISPRi** – KRAB doména) nebo epigenetickými efektory (DNMT3A, Tet1, p300 pro metylaci/acetylaci) k regulaci exprese bez změny sekvence DNA.

### 💬 Argumentační základ pro vědeckou debatu u kolokvia

1.  **Proč CRISPR-Cas9 zcela vytlačil ZFN a TALENs?** Při debatě zdůrazni, že u ZFN a TALENs byla specifita kódována v *proteinu* – pro každý nový gen bylo nutné navrhnout a vyčistit unikátní proteinový pár se štěpným modulem **FokI** . U CRISPR-Cas9 je protein Cas9 univerzální a specifita je určena pouhou **20-nt naváděcí sekvencí v sgRNA**, což zjednodušilo a zlevnilo genetické inženýrství o několik řádů.

2.  **Význam dimerizace FokI pro zamezení Off-Target efektům:** Vyzdvihnout, že požadavek na dimerizaci dvou FokI domén u TALENs vedl k vývoji tzv. **Cas9 nickáz** (nCas9) nebo **FokI-dCas9 fúzí**, kde se pro štěpení DNA u CRISPR vyžadují dvě přilehlá nasednutí gRNA, což výrazně potlačuje nežádoucí *off-target* štěpení v genomu.

3.  **Klinické aplikace editace genomu:** Můžeš zmínit využití editace při opravách monogenních chorob, jako je **Duchennova svalová dystrofie (DMD)**, **Huntingtonova choroba** či **srpkovitá anémie**.

<!-- -->
