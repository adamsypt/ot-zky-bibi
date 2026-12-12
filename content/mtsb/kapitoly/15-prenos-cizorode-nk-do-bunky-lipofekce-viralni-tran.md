# Přenos cizorodé NK do buňky. Lipofekce+ virální transfekce (výhody, rozdíly)

### 1. Podstata přenosu cizorodé NK a fyzikální bariéra

Nukleové kyseliny (DNA i RNA) nesou na své fosfátové kostře silný záporný náboj. Jelikož je záporně nabitá i lipidová dvouvrstva plazmatické membrány buněk, nemohou volné molekuly NK do buněk pronikat pasivní difúzí. Obě metody využívají odlišný princip, jak tuto elektrostatickou a hydrofobní bariéru překonat.

### 2. Lipofekce (Biochemická metoda využívající kationické lipidy)

**A. Princip a mechanismus účinku**

- **Lipofekční reagenty:** Jedná se o syntetické analogy fosfolipidů biologických membrán obsahující kationickou hlavičku a lipidový řetězec.

- **Vznik lipoplexů:** Kationické lipidy elektrostaticky kompenzují záporný náboj NK a obalují ji do lipidových měchýřků – **lipozómů** za vzniku tzv. *lipoplexů*.

- **Vstup do buňky:** Uptake lipoplexu do buňky je zprostředkován **endocytózou** (případně přímou fúzí s plazmatickou membránou). Z endozómu se vnesená NK uvolňuje do cytosolu a následně proniká do jádra.

- **Příklady reagentů:** *Lipofectamine 2000, FuGene HD, TransFast, Transfectine, jetPEI*.

**B. Výhody lipofekce**

- **Široká variabilita přenášeného materiálu:** Umožňuje přenášet malé oligonukleotidy (siRNA, miRNA), mRNA, plasmidovou DNA i obří **kvasinkové umělé chromozomy (YAC)**.

- **Vysoká účinnost u standardních linií:** Překonává starší biochemické metody (kalcium-fosfátovou sraženinu či DEAE-dextran).

- **Rychlá a snadná příprava:** Smíchání reagentu s DNA/RNA v pufru zabere několik minut bez nutnosti specializovaného přístrojového vybavení.

- **Šetrnost k séru:** Mnohé moderní reagenty umožňují transfekci přímo v kultivačním médiu s přítomností fetálního telecího séra.

**C. Limity a nevýhody lipofekce**

- **Nutnost optimalizace:** Vyžaduje přesné ladění poměru DNA/reagent pro minimalizaci cytotoxicity.

- **Nižší účinnost u primokultur a nedělících se buněk:** U těžko transfekovatelných buněk (např. suspenzní leukemické linie či primární neurony) bývá účinnost lipofekce výrazně omezená.

### 3. Virální transfekce (Transdukce)

**A. Princip a mechanismus účinku**

- **Transdukce:** Přenos exogenní NK do buněk pomocí modifikovaných virálních vektorů se označuje jako **transdukce**.

- **Používané virální vektory:** Najčastěji se využívají **lentiviry, adenoviry, adeno-asociované viry (AAV)** a **herpesviry**.

- **Proces přípravy:** Terapeutická či studovaná NK se nejprve zabalí do virálních částic, které se namnoží a zkompletují v tzv. **balicích buněčných liniích** (např. HEK293T).

**B. Výhody virální transdukce**

- **Mimořádně vysoká účinnost (téměř 100 %):** Využívá přirozenou evoluční schopnost virů infikovat hostitelskou buňku.

- **Přímé doručení do jádra:** Viry efektivně transportují genetickou informaci přímo do jádra i u **nedělících se buněk a primokultur**.

- **Možnost stabilní integrace:** Lentivirální vektory umožňují trvalé začlenění transgene do genomu hostitele.

**C. Limity a nevýhody virální transdukce**

- **Pracná a časově náročná příprava:** Vyžaduje kultivaci balicích linií, izolaci, purifikaci a stanovení titru viru.

- **Striktní kapacitní limit kapsidy:** Horní hranice velikosti vnášené DNA je omezená – např. u AAV vektorů činí **maximálně cca 4,5 kb**.

- **Bezpečnostní a imunitní rizika:** Možná imunogenicita či riziko inzercní mutageneze u integračních virů.

### 4. Srovnání v přehledné tabulce

![](img/image12.png)

**Nápady a argumentační základy pro vědeckou debatu u kolokvia:**

1.  **Cílená volba metody podle typu experimentu:** Pokud potřebuješ provést rychlý screening na stabilních adherenčních liniích (např. reporter assay v LS180 nebo HepG2), je jasnou volbou **lipofekce** díky své rychlosti. Pokud však pracuješ s primárními lidskými T-lymfocyty či neuronálními primokulturami, lipofekce selže a je nutné zvolit **lentivirální transdukci** nebo fyzikální **nucleofekci**.

2.  **Kombinace v moderní genové terapii (mRNA vakcíny jako pokročilá lipofekce):** V debatě můžeš zmínit přesah k Nobelově ceně za medicínu 2023 (Karikó & Weissman). **Lipidové nanočástice (LNP)** využívané u mRNA vakcín představují pokročilou formu *in vivo* lipofekce. Chrání mRNA před RNázami a umožňují její fúzi s plazmatickou membránou imunitních buněk bez rizika integrace do genomu, které by hrozilo u virálních vektorů.

3.  **CRISPR-Cas9 doručení:** Při doručování CRISPR komponent lze plasmid s Cas9/sgRNA lipofekovat. Avšak pro snížení *off-target* efektů je výhodnější použít RNP komplex (protein Cas9 + gRNA) doručený elektroporací/lipofekcí, případně využít AAV viry pro *in vivo* aplikaci u tkání.

<!-- -->
