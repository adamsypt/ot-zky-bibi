# Přenos cizorodé NK do buňky, důvody, techniky

### 1. Důvody pro vnášení cizorodé NK do buněk

Vnášení exogenní DNA nebo RNA (transfekce, transdukce, transformace) patří k základním pilířům funkční genomiky, biotechnologií a biomedicíny. Mezi hlavní důvody patří:

1.  **Over-exprese (zesílení exprese):** Vnesení kódující sekvence pod silný promotor k produkci reakčního proteinu či k funkčnímu posílení dráhy.

2.  **Silencing / Knockdown (potlačení exprese):** Vpravit **siRNA, miRNA nebo shRNA** pro posttranskripční útlum neboli degradaci specifické mRNA (RNAi).

3.  **Exprese reportérového konstruktu:** Spojení promotoru s **luciferázou, beta-galaktosidázou nebo GFP** pro studium transkripční aktivity a signálních drah.

4.  **Exprese fúzních proteinů a značek:** Fúze s fluorescenčními proteiny (GFP, mCherry) nebo epitopovými tagy (HA, FLAG, His) k lokalizaci a imunoprecipitaci.

5.  **Funkční studie mutantních proteinů:** Exprese konstitutivně aktivních či dominantně-negativních mutand pro objasnění role konkrétních aminokyselin.

6.  **Editace genomu (CRISPR-Cas9, TALENs, ZFNs):** Vnesení komponent pro zavedení cílených genových knockoutů, substitucí nebo base/prime editingu.

7.  **Genová terapie a vývoj vakcín:** Oprava mutací u monogenních chorob (např. Duchennova svalová dystrofie, srpkovitá anémie) nebo doručení mRNA v lipidových nanočásticích (LNP).

8.  **Produkce transgenních organismů a Molekulární farmaření (*Molecular Pharming*):** Využití buněk či zvířat/rostlin jako bioreaktorů pro výrobu biologických léčiv a terapeutických proteinů.

### 2. Klasifikace technik přenosu cizorodé NK

Jelikož záporně nabitá fosfátová kostra nukleových kyselin nemůže volně procházet záporně nabitou lipidovou dvouvrstvou plazmatické membrány, využívají se tři hlavní metodické přístupy:

![](img/image11.png)

**A. Biochemické (chemické) metody**

Využívají tvorbu kationických komplexů, které neutralizují záporný náboj DNA a stimulují její vstup do buňky endocytózou.

1.  **Lipofekce (Lipozómy):**

    - **Princip:** Syntetické kationické lipidy (např. *Lipofectamine 2000, FuGene HD, jetPEI*) tvoří s DNA/RNA komplexy zvané **lipoplexy**. Ty fúzují s plazmatickou membránou nebo podléhají endocytóze.

    - **Výhody:** Vysoká účinnost, univerzálnost (přenáší plasmidy, siRNA, mRNA i YAC – kvasinkové umělé chromozomy), možnost transfekce v přítomnosti séra.

2.  **Kalcium-fosfátová metoda:**

    - **Princip:** Reakcí CaCl2 a Na3PO4 v přítomnosti DNA vzniká jemná nerozpustná sraženina fosforečnanu vápenatého s navázanou DNA, kterou buňky pohltí endocytózou.

    - **Výhody/Nevýhody:** Velmi levná metoda vhodná pro transientní i stabilní expresi; vyžaduje však přesné pH (6,95) a často se kombinuje s glycerolovým či teplotním šokem.

3.  **DEAE-dextran:**

    - Polykationtový polymer vážící DNA. Není vhodný pro stabilní transfekci (nízká integrace do genomu).

**B. Fyzikální metody**

Překonávají membránovou bariéru přímým mechanickým, elektrickým nebo magnetickým zásahem.

1.  **Elektroporace (a Nucleofection):**

    - **Princip:** Krátký vysokonapěťový elektrický pulz naruší lipidovou dvouvrstvu a vytvoří dočasné mikro-póry, kterými DNA/RNA vstupuje do cytosolu.

    - **Pokročilá verze (Amaxa Nucleofector):** Speciální elektrické pulzy v kombinaci s pufry doručují cizorodou NK **přímo do jádra** i u těžko transfekovatelných buněk (primokultury, kmenové buňky, suspenzní krevní linie).

    - **Nevýhody:** Vyšší mortalita buněk, drahé jednorázové elektroporační kyvety a pufry.

2.  **Mikroinjekce:** Přímé mechanické vpravení DNA skleněnou mikropipetou pod mikroskopem přímo do jádra/cytosolu (využití při tvorbě transgenních živočichů vpravením do oocytů či embryonálních kmenových buněk).

3.  **Biolistické nastřelování (Gene gun):** Zlaté či wolframové mikročástice obalené DNA jsou tlakem plynu „nastřelovány“ do pletiv (využití zejména u rostlinných buněk s buněčnou stěnou).

4.  **MATra (*Magnet Assisted Transfection*):** NK se naváže na magnetické nanočástice (*MagTag*) a do buněk se vtahuje pomocí vnějšího magnetického pole umístěného pod kultivační destičkou.

**C. Virální metody (Transdukce)**

- **Princip:** Využívají přirozenou schopnost virů infikovat hostitelskou buňku a vpravit do ní svou nukleovou kyselinu. Používají se modifikované **rekombinantní virální vektory** (lentiviry, adenoviry, adeno-asociované viry / AAV, herpesviry).

- **Příprava:** Virální částice neschopné replikace se množí v **balicích buněčných liniích** (např. HEK293T).

- **Výhody/Limity:** Extrémně vysoká účinnost (téměř 100 % buněk), schopnost infikovat i nedělící se buňky (lentiviry). Limitem je časově pracná příprava viru, bezpečnostní rizika a omezená kapacita vektoru (např. u AAV max. ~4,5 kb).

### 3. Transientní vs. Stabilní transfekce a selekce

- **Transientní (dočasná) transfekce:**

  - Vnesený plasmid zůstává mimo genom (epizomálně).

  - Při dělení buněk se plasmid nereplikuje a postupně se "ztrácí" (efekt trvá cca 24–72 hodin).

- **Stabilní transfekce:**

  - Přibližně 1 z 10<sup>4</sup> buněk náhodně zařadí (integruje) exogenní DNA do svého genomu.

  - Ke získání stabilně transfekované linie je nutný **selekční tlak** pomocí antibiotik.

  - **Selekční geny / Selekční média:** Plasmid nese gen rezistence k antibiotiku; nepřeformované buňky po přídavku antibiotika odumírají.

    - **Geneticin (G418 / Neomycin):** Gen *neo* / *NPT-II*.

    - **Hygromycin B:** Gen *hph*.

    - **Puromycin:** Gen *pac*.

    - **Blasticidin S:** Gen *bsr*.

    - **Zeocin:** Gen *Sh ble*.

### 💬 Tipy pro vědeckou debatu u kolokvia

1.  **Forma doručení CRISPR-Cas9 (Plasmid vs. mRNA vs. RNP):** U kolokvia zdůrazni, že způsob doručení zásadně ovlivňuje specifitu (*off-target* efekty). Pokud vpravíme CRISPR jako **plasmid** (DNA), Cas9 se exprimuje dlouhodobě, což zvyšuje riziko nežádoucích zlomů jinde v genomu. Pokud doručíme Cas9 ve formě **mRNA** nebo přímo jako rekombinantní **RNP komplex** (protein Cas9 + gRNA např. elektroporací), efekt je rychlý a časově omezený, což dramaticky **snižuje off-target štěpení**.

2.  **Význam Lipidových nanočástic (LNP) u mRNA vakcín:** Můžeš zmínit přesah k Nobelově ceně 2023 (Karikó & Weissman). Volná mRNA v těle okamžitě podléhá RNázám. Její enkapsulace do **lipidových nanočástic (LNP)** – což je pokročilá forma lipofekce – chrání mRNA před degradací a zprostředkuje její fúzi s plazmatickou membránou dendritických buněk a myocytů.

<!-- -->
