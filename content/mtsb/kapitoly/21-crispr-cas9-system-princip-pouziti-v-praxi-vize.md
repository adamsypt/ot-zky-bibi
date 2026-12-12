# Crispr/Cas9 systém, princip, použití v praxi, vize

### 1. Princip systému CRISPR/Cas9

Systém CRISPR/Cas původně představuje **získanou (adaptivní) imunitu prokaryot** (bakterií a archeí) proti cizorodým genetickým elementům, jako jsou fágy nebo plazmidy.

**Molekulární podstata v laboratorním použití:**

- **Klíčové složky:**

  - **Cas9 nukleáza:** *Dual-RNA-guided dsDNA endonukleáza* obsahující dvě štěpné katalytické domény (**HNH** a **RuvC**).

  - **sgRNA (*single guide RNA* / gRNA):** Uměle vytvořená chimerická molekula vzniklá fúzí **crRNA** (obsahuje 20-nt naváděcí sekvenci / spacer komplementární k cíli) a **tracrRNA** (transaktivační RNA tvořící lešení pro vazbu Cas9).

  - **PAM motiv (*Protospacer-Adjacent Motif*):** Krátký motiv v cílové DNA (u *Sp*Cas9 sekvence **NGG**), v jehož těsné blízkosti dochází k rozpoznání a rozštěpení obou vláken DNA.

- **Reparační mechanizmy po vyvolání zlomu (DSB):**

  - **NHEJ (*Non-Homologous End Joining*):** Nehomologní spojování konců náchylné k chybám, které zavádí inzerce/delece (indely), způsobuje posun čtecího rámce a vedie ke **genovému knockoutu**.

  - **HDR (*Homology-Directed Repair*):** Přesná oprava pomocí homologní rekombinace za přítomnosti dodané donorní DNA šablony, což umožňuje **přesný knock-in** nebo korekci mutace.

### 2. Použití v praxi

**A. Biomedicína a genová terapie**

- **Cílená oprava monogenetických onemocnění:**

  - **Duchennova svalová dystrofie (DMD):** Gonozomální recesivní onemocnění způsobené mutací v genu pro dystrofin; díky postižení jediného genu představuje ideální cíl pro genovou terapii.

  - **Huntingtonova choroba:** Neurodegenerativní onemocnění způsobené patologickým zmnožením tripletů CAG v genu pro huntingtin (*HTT*).

  - **Srpkovitá anémie:** Autozomálně recesivní onemocnění způsobené bodovou mutací v β-řetězci hemoglobinu (záměna kyseliny glutamové za valin na 6. pozici).

  - **Další dědičné poruchy:** Angelmanův syndrom, Spinocerebelární ataxie či tyrosinemie typu I.

- **Ex vivo a In vivo terapie:**

  - *Ex vivo:* Odběr buněk pacienta, jejich oprava v laboratoři a autologní transplantace zpět.

  - *In vivo:* Přímé doručení editačních komponent pomocí nevirálních (lipidové nanočástice) nebo virálních vektorů (AAV) do tkání.

- **Boj proti infekcím a virům:** Zacílení na virulentní faktory, geny rezistence na antibiotika a eliminace latentních virových genomů (např. omezení replikace herpetických virů či odstranění DNA viru Epstein-Barrové – EBV).

**B. Základní výzkum a biotechnologie**

- **Tvorba modelových organismů:** Příprava knockoutovaných a knockinových zvířecích modelů (např. v *Czech Centre for Phenogenomics*).

- **Ksenotransplantace:** Rozsáhlá genetická úprava prasečí DNA na desítkách míst (např. 62 modifikací) pro přípravu orgánů vhodných k transplantaci lidem bez rizika odvržení či přenosu endogenních retrovirů.

- **Aplikované biotechnologie:** Úprava potravinářských plodin, produkce nových materiálů (např. genetická modifikace pavouků k produkci červeného fluoreskujícího hedvábí).

### 3. Vize do budoucna a etické výzvy

**A. Technologický posun: Editace bez dvouřetězcových zlomů (DSB)**

Ke snížení rizika chromozomálních reorganizací a mimocílového štěpení (*off-target*) směřuje vývoj k bezpečnějším derivátům:

- **Base Editing (Editory bází):** Fúze Cas9 nickázy (nCas9) s deaminázou umožňuje přímou konverzi jedné báze na druhou (např. C na T) bez vzniku DSB.

- **Prime Editing:** Fúze nCas9 s reverzní transkriptázou a speciální **pegRNA** zprostředkovává precizní inzerce, delece a substituce bez zlomů obou vláken.

- **Epigenetická editace (CRISPRi / CRISPRa):** Využití katalyticky inaktivované **dCas9** fúzované s transkripčními aktivátory, represory nebo epigenetickými efektory (DNMT3A, Tet1, p300) k cílené modulaci metylace DNA či acetylace histonů **bez jakékoliv změny primární sekvence DNA**.

**B. Etické otázky a regulace**

- **Modifikace lidské zárodečné linie (*Germline Editing*):** Kontroverze spojené s úpravou lidských embryí (např. případ čínského vědce He Jiankuiho, který upravil receptor *CCR5* u embryí dvojčat pro rezistenci vůči HIV) vedly k vytvoření globálních registrů WHO a k přísné etické regulaci zásahů do dedičného genomu.

- **Ekolologické aplikace (*Gene Drives*):** Cílené šíření genetických modifikací v divokých populacích (např. sterilizace komárů přenášejících malárii).

Zde je **5 klíčových diskusních okruhů**, které pokrývají celou šíři tématu:

**1. Rizika zlomů obou vláken (DSB) vs. Precizní editory bez zlomů (Base & Prime Editing)**

- **Předmět debaty:** Klasická editace genomu pomocí aktivních nukleáz (Cas9, Cas12a) vytváří v DNA **dvouřetězcového zlomy (DSB)**.

- **Kritický argument:** Oprava DSB dráhou **NHEJ** je sice účinná pro vytvoření **genového knockoutu** (přes indely a posun čtecího rámce), ale přesná oprava pomocí **HDR** s dodanou donorní DNA bývá v mnoha buňkách neefektivní. Vytváření DSB navíc nese riziko **chromozomálních reorganizací** a nežádoucího **off-target štěpení**.

- **Moderní řešení:** Přechod k **Base Editorům** (fúze nCas9/dCas9 s cytidin deaminázou pro přímou konverzi bazí C na T) a **Prime Editorům** (fúze nCas9 s reverzní transkriptázou a pegRNA), které umožňují precizní substituce i inzerce **bez nutnosti generovat dvouřetězcové zlomy**.

**2. Trvalý zásah do sekvence DNA vs. Dočasná a epigenetická regulace (dCas9)**

- **Předmět debaty:** Přímá editace DNA způsobuje trvalé a dědičné změny v genomu.

- **Kritický argument:** Pro studium esenciálních genů nebo pro bezpečnější terapie je výhodnější regulovat expresi **bez změny primární sekvence DNA**.

- **Moderní řešení:** Využití **katalyticky neaktivní "mrtvé" dCas9**:

  - **CRISPRi a CRISPRa:** Fúze dCas9 s represory (KRAB) nebo aktivátory (VP64, VPR) pro **reverzibilní řízení transkripce**.

  - **Epigenetická editace:** Fúze dCas9 s enzymy modifikujícími **metylaci DNA** (DNMT3A, Tet1) nebo **histonové značky** (p300 pro acetylaci). Změny jsou potenciálně vratné, ale přenášejí se do dceřiných buněk.

**3. Vliv molekulární formy doručení (Delivery) na specifitu a Off-Target efekty**

- **Předmět debaty:** Úspěch a bezpečnost editace závisí na způsobu vpravení komponent do buňky.

- **Kritický argument:** Pokud se doručuje **plasmidová DNA** kódující Cas9 a sgRNA, dochází v buňce k dlouhodobé over-expresi Cas9, což dramaticky zvyšuje riziko **off-target štěpení**.

- **Moderní řešení:** Doručení ve formě **RNP komplexu (rekombinantní protein Cas9 + sgRNA)** – např. elektroporací nebo pomocí **lipidových nanočástic (LNPs)**. RNP komplex působí v buňce ihned a rychle podléhá degradaci, což **zvyšuje přesnost a snižuje off-target efekty**.

**4. Klinické aplikace u monogenetických chorob vs. Etika úprav zárodečné linie**

- **Předmět debaty:** CRISPR představuje naději pro léčbu dědičných onemocnění způsobených mutací v jediném genu.

- **Kritický argument:** Mezi typické terče patří **Duchennova svalová dystrofie (DMD)**, **Huntingtonova choroba** (zmnožení CAG tripletů v genu *HTT*), **Srpkovitá anémie** (zaměněná kyselina glutamová za valin na 6. pozici β-řetězce) či **Spinocerebelární ataxie**. Kromě toho umožňuje ksenotransplantace (např. 62 modifikací v prasečím genomu).

- **Etický konflikt:** Kontroverze okolo **editace lidské zárodečné linie (Germline Editing)**. Případ čínského vědce He Jiankuiho, který upravil receptor *CCR5* u embryí dvojčat pro rezistenci k HIV, ukázal riziko neetického hazardu a vedl k vytvoření **globálních registrů WHO** pro sledování úprav lidského genomu.

**5. Využití mimo medicínu: Výzkum a biotechnologické inženýrství**

- **Předmět debaty:** Využití technologie CRISPR sahá daleko za hranice humánní medicíny.

- **Kritický argument:** V základním výzkumu slouží k tvorbě modelových organismů (např. v *Czech Centre for Phenogenomics*) nebo k **CRISPR imagingu** (vizualizace genomických lokusů v živých buňkách pomocí dCas9 fúzované s fluorescenčními proteiny). V biotechnologiích umožňuje inženýrství plodin či netradičních biomateriálů – například přípravu pavouků produkuijících fluoreskující červené pavoučí hedvábí.
