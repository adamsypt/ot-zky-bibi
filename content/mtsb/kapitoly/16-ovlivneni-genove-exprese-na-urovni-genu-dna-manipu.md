# Ovlivnění genové exprese na úrovni genu (DNA manipulace) a na úrovni RNA (porovnání, použití), miRNA (microRNA)

### 1. Ovlivnění genové exprese na úrovni genu (DNA manipulace / Gene Editing)

Manipulace na úrovni DNA cílí přímo na genomickou sekvenci v jádře buněk s cílem zavedení **trvalých a dědičných změn**.

**A. Editace zprostředkovaná dvouřetězcovými zlomy (DSB – Double-Strand Breaks)**

Hlavní nástroje představují programovatelné nukleázy: **ZFNs** (*Zinc Finger Nucleases*), **TALENs** (*TAL Effector Nucleases*) a **CRISPR-Cas9** (*Clustered Regularly-Interspaced Short Palindromic Repeats*). U CRISPR-Cas9 je nukleáza Cas9 (obsahující katalytické domény **HNH** a **RuvC**) naváděna syntetickou **sgRNA** (chimerická fúze crRNA a tracrRNA) na cílovou sekvenci DNA v blízkosti **PAM motivu** (např. NGG).

Po vytvoření DSB zprostředkovává buňka opravu dvěma hlavními dráhami:

1.  **NHEJ (*Non-Homologous End Joining*):** Nehomologní spojování konců náchylné k chybám. Zavádí náhodné inzerce nebo delece (*indely*), což způsobuje posun čtecího rámce (*frameshift*) a tvorbu předčasného stop kodonu → vedoucí ke **genovému knockoutu**.

2.  **HR (*Homologous Recombination*):** V přítomnosti dodané donorní DNA probíhá přesná homologní rekombinace → umožňující **genový knock-in** (vložení nového genu) nebo cílenou opravu mutací.

**B. Pokročilé editační technologie bez tvorby DSB**

Aby se předešlo riziku nežádoucích chromozomálních aberací způsobených DSB, byly vyvinuty modifikované varianty:

- **Base Editors (Editory bází):** Fúze inaktivované Cas9 nickázy (**nCas9**) s cytidin deaminázou zprostředkovává přímou konverzi báze C na T (přes uracilový meziprodukt) bez vzniku DSB.

- **Prime Editors:** Fúze nCas9 s reverzní transkriptázou (RT) využívající speciální **pegRNA** (obsahující RT templát a vazebné místo pro primer), což umožňuje precizní inzerce, delece či substituce bez zlomů.

- **Transkripční a epigenetické modulátory (dCas9):** Využívají katalyticky inaktivovanou „mrtvou“ **dCas9** fúzovanou s:

  - Transkripčními aktivátory (**CRISPRa** – např. VP64, VPR) nebo represory (**CRISPRi** – např. KRAB doména) k dočasné modulaci transkripce.

  - Epigenetickými efektory (DNMT3A, Tet1, p300) k cílené **metylaci/demetylaci DNA** nebo **acetylaci histonů** bez změny primární sekvence DNA.

- **CRISPR Imaging:** Fúze dCas9 s fluorescenčními proteiny (GFP) pro dynamické vizuální sledování konkrétních genových lokusů v živých buňkách.

### 2. Ovlivnění genové exprese na úrovni RNA (Posttranskripční modulace)

Modulace na úrovni RNA nezasahuje do samotné sekvence DNA, ale reguluje množství nebo translaci již nasycené mRNA v cytosolu.

**A. RNA Interference (RNAi)**

Proces posttranskripčního umlčování genů (*gene silencing / knockdown*) vyvolaný dvouvláknovou RNA:

- **siRNA (small interfering RNA):** Exogenně dodané krátké dvouvláknové RNA komplexy (21–23 bp), které podléhají 100% komplementární vazbě na cílovou mRNA a vedou k její enzymatické degradaci v komplexu **RISC** (*RNA-Induced Silencing Complex*).

- **shRNA (short hairpin RNA):** Vektorově doručované RNA vlásenky exprimované v jádře, které jsou následně zpracovány enzymem Dicer na siRNA pro dlouhodobější knockdown.

**B. Další přístupy na úrovni RNA**

- **RNA Editory (Cas13):** Nukleázy řady **Cas13** cílené výhradně na RNA. Katalyticky aktivní Cas13 degraduje cílovou mRNA, zatímco inaktivovaná verze fúzovaná s adenosindeaminázou zprostředkovává editaci RNA (např. konverzi A na I).

- **Antisense oligonukleotidy (ASO):** Jednovláknové oligonukleotidy fyzikálně blokující translaci ribozomem nebo indukující degradaci pomocí RNázy H.

### 3. Srovnání manipulací na úrovni DNA a RNA

![](img/image13.png)

### 4. MicroRNA (miRNA) – Biogeneze, mechanismus a význam

Za objev **microRNA** a její klíčové role v posttranskripční regulaci genové exprese byla udělena **Nobelova cena za fyziologii a medicínu 2024** (*Victor Ambros a Gary Ruvkun*).

![](img/image14.png)![](img/image15.png)

**A. Charakteristika a biogeneze**

- **Definice:** Krátké endogenní nekódující RNA o délce **21–23 nukleotidů**.

- **Zpracování:** Transkribují se v jádře jako dlouhé **pri-miRNA**, které jsou enzymatickým komplexem **Drosha/DGCR8** oříznuty na **pre-miRNA** (strukturu vlásenky). Po exportu do cytosolu (pomocí Exportinu-5) je Dicer štěpí na krátký dvouvláknový duplex.

**B. Molekulární mechanismus účinku (Rozdíl oproti siRNA)**

- Jedno vlákno miRNA je v cytosolu začleněno do **efektorového komplexu RISC** (klíčovou složkou jsou proteiny řady **Argonaute / AGO**).

- **Nedokonalá komplementarita:** Na rozdíl od siRNA se miRNA váže k cílové mRNA **s nedokonalou komplementaritou bází**, a to především v oblasti **3' UTR** (untranslated region) skrze tzv. *seed sekvenci* (2.–8. nukleotid miRNA).

- **Důsledek vazby:** Nedokonalé párování nevede k přímému hydrolytickému rozštěpení, ale k **represi/inhibici translace** na ribozomech a k postupné **deadenylaci a degradaci mRNA**.

- **Pleiotropní účinek:** Díky nedokonalé komplementaritě dokáže **jediná miRNA regulovat expresi až stovek různých mRNA transkriptů**, čímž působí jako globální master-regulátor buněčného vývoje, diferenciace i onkogeneze.

### 💬 Argumentační základ pro vědeckou debatu u kolokvia

1.  **Knockout (DNA) vs. Knockdown (RNA):** V debatě zdůrazni, že při výzkumu esenciálních genů (jejichž kompletní ztráta vede k buněčné smrti) nelze připravit trvalý genový knockout (CRISPR-Cas9). V takovém případě je nutné zvolit dočasný a odstupňovaný **knockdown pomocí siRNA/shRNA** nebo reverzibilní inhibici pomocí **CRISPRi (dCas9-KRAB)**.

2.  **Off-target účinky a jejich řešení:** U editace genomu (CRISPR-Cas9) představuje hlavní riziko *off-target* štěpení nechtěných míst v genomu. K řešení se využívají vysoce specifické varianty (eSpCas9, HypaCas9), doručování ve formě krátce žijícího **RNP komplexu** (protein Cas9 + sgRNA) nebo technologie **Base/Prime editingu**, které nevytvářejí nebezpečné DSB.

3.  **Klinický potenciál miRNA:** Můžeš vyzdvihnout, že stabilní cirkulující miRNA v krevní plazmě slouží jako **neinvazivní biomarkery** pro včasnou diagnostiku nádorových onemocnění, a syntetická **antagomíra** (oligomery inhibující nadměrně exprimované onkogenní miRNA) vstupují do klinických studií.

<!-- -->
