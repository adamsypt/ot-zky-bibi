# Centrální dogma molekulární biologie, metody sledování transkripce genů

### 1. Centrální dogma molekulární biologie a jeho modifikace

**Centrální dogma molekulární biologie** formuloval Francis Crick (1958, revidováno 1970). Popisuje jednosměrný tok a přenos genetické informace v biologických systémech mezi nukleovými kyselinami a proteiny.

**A. Základní (kanonický) kanál toku informace**

1.  **Replikace (DNA** → **DNA):** Přenos genetické informace z mateřské do dceřiné molekuly při dělení buněk.

2.  **Transkripce (DNA** → **RNA):** Syntéza RNA (především pre-mRNA a mRNA) podle matrice jednoho vlákna DNA katalyzovaná RNA polymerázami.

3.  **Translace (RNA** → **Protein):** Překlad nukleotidové sekvence mRNA do primární struktury aminokyselinového řetězce na ribozomech za účasti tRNA a rRNA.

**B. Výjimky, doplňky a korekce centrálního dogmatu**

- **Reverzní transkripce (RNA** → **DNA):** Přepis RNA do DNA katalyzovaný enzymem **reverzní transkriptázou** (objeven u retrovirů – Howard Temin a David Baltimore, Nobelova cena 1975). Využívá se též u eukaryot při syntéze telomer (telomeráza).

- **Replikace RNA (RNA** → **RNA):** Množení RNA virů pomocí **RNA-dependentní RNA polymerázy**.

- **Nekódující RNA (ncRNA):** Značná část transkriptomu není translatována do proteinů, ale funkční molekuly RNA působí přímo jako regulátory exprese (microRNA/miRNA, lncRNA, snRNA, piRNA).

- **Priony:** Přenos konformační informace z proteinu na protein bez účasti nukleových kyselin (Stanley Prusiner).

- **Epigenetika:** Modifikace DNA (metylace cytosinů) a histonů (acetalizace, metylace) mění přístupnost genů pro transkripci, aniž by docházelo ke změně primární sekvence DNA.

### 2. Metody sledování a analýzy transkripce genů (Transkriptomika)

Množství a dynamika **mRNA (transkriptomu)** odráží aktuální transkripční aktivitu genů. Metody sledování transkripce dělíme do čtyř hlavních metodických skupin:

![](img/image10.png)

**A. Metody založené na hybridizaci nukleových kyselin**

- **Northern blotting (Northern blot):**

  1.  Izolace celkové RNA nebo mRNA.

  2.  **Elektroforetická separace** RNA na agarosovém gelu za **denaturujících podmínek** (přídavek formaldehydu k zamezení tvorby sekundárních struktur).

  3.  **Transfer (blotting)** separované RNA z gelu na nylonovou či nitrocelulózovou membránu pomocí kapilárních sil.

  4.  **Fixace RNA** na membránu pomocí UV záření (**UV-crosslink**).

  5.  **Hybridizace** se značenou komplementární cDNA nebo oligonukleotidovou sondou (radioaktivně <sup>32</sup>P nebo neradioaktivně digoxigeninem – DIG).

  - *Využití:* Stanovení přítomnosti, velikosti a relativní hladiny konkrétního transkriptu.

- **DNA Microarrays (DNA čipy):**

  - Na skleněném nosiči jsou v mikromřížkách imobilizovány tisíce známých cDNA sond.

  - Hybridizací s fluorescenčně značenou cDNA získanou z testovaných buněk (např. kontrola vs. ovlivněná buňka značené fluorofory Cy3/Cy5) lze sledovat **expresi tisíců genů současně**.

- **RPA (Ribonuclease Protection Assay):**

  - Hybridizace značené RNA sondy s cílovou RNA probíhá v roztoku. Nehybridizované jednovláknové úseky jsou odštěpeny ribonukleázou (RNázou) a chráněné RNA duplexy se separují na denaturujícím PAGE gelu.

**B. Metody založené na PCR amplifikaci**

- **RT-PCR (Semikvantitativní PCR s reverzní transkripcí):**

  - Přepis izolované mRNA do jednovláknové **cDNA** pomocí reverzní transkriptázy a oligo-dT primerů. Následuje standardní PCR amplifikace a detekce elektroforézou.

- **qRT-PCR / Real-Time PCR (Kvantitativní PCR v reálném čase):**

  - Umožňuje přesné měření nárůstu amplikonu v reálném čase během exponenciální fáze PCR.

  - **Interkalační barviva (SYBR Green):** Fluoreskují po nevazebné interkalaci do jakékoliv dsDNA (méně specifické).

  - **Hydrolyzační TaqMan sondy:** Specifické oligonukleotidy obsahující na 5' konci **reportérový fluorofor** a na 3' konci **zhášeč (quencher)**. Při PCR 5' exonukleázová aktivita *Taq* polymerázy odštěpí fluorofor od zhášeče, čímž vznikne fluorescenční signál přímo úměrný počtu kopií cDNA.

**C. Transkripční fúze a reportérové genové eseje (Gene Reporter Assays)**

Kvantifikují **transkripční aktivitu promotoru** a studují vliv transkripčních faktorů či léčiv.

- **Principiální postup:**

  - Promotor studovaného genu (např. *CYP3A4*) se vkládá na plasmidový vektor před **reportérový gen**.

  - Vektor je transfekován do buněčné linie (např. LS180, HepG2) spolu s expresním plasmidem nesoucím transkripční faktor (např. *pSG5-hPXR*).

- **Používané reportérové geny:**

  1.  **Firefly / NanoLuc Luciferáza:** Katalyzuje oxidaci luciferinu za vyzáření bioluminiscence (extrémně citlivá, široký dynamický rozsah).

  2.  **GFP / RFP:** Přímé měření fluorescence bez nutnosti přídavku substrátu.

  3.  **beta-galaktosidáza (\\lacZ\\):** Enzymatická konverze chromogenního substrátu (X-gal / ONPG).

  4.  **CAT (Chloramfenikolacetyltransferáza):** Acetylace radioaktivního chloramfenikolu.

**D. Vizualizace transkripce v reálném čase na úrovni jednotlivých molekul (In vivo imaging)**

- **MS2 / MCP systém:**

  - Do netranslatované oblasti sledovaného genu se vpraví pole sekvencí tvořících **24x MS2 RNA vlásenky (stem-loops)** odvozené z fága MS2.

  - V buňce se současně exprimuje obalový protein fága MS2 (**MCP**) fúzovaný s fluorescenčním proteinem (GFP).

  - Specifická vazba MCP-GFP na vznikající nascentní RNA transkripty umožňuje pod mikroskopem sledovat **transkripční pulzy a transport jediné molekuly RNA v živé buňce v reálném čase**.

### 💬 Tipy pro vědeckou debatu u kolokvia

1.  **Northern Blot vs. qRT-PCR:** Při debatě uveď, že ačkoliv je qRT-PCR nesrovnatelně citlivější a rychlejší než Northern blot, Northern blot má stále svou nezastupitelnou roli – dokáže totiž odhalit **velikost transkriptu, alternativní sestřih (splicing) a degradační meziprodukty RNA**, což samotná PCR nedokáže.

2.  **Riziko over-exprese u reportérových esejí:** Zdůrazni metodický artefakt kotransfekčních esejí: Při vnesení velkého množství expresního plasmidu (např. *pSG5-hPXR*) dochází ke **stažení nefyziologicky vysoké nad-exprese (over-expression)** proteinu. To narušuje přirozenou stechiometrii transkripčních faktorů a koaktivátorů v buňce, což je nutné vzít v úvahu při interpretaci EC50.

3.  **MS2/MCP jako průlom v dynamice transkripce:** Zmíň, že tradiční metody (qRT-PCR, čipy) poskytují pouze statický "snímek" průměrné populace zlyzovaných buněk. Systém MS2/MCP naproti tomu ukázal, že transkripce neprobíhá spojitě, ale v tzv. **transkripčních burstem (stochastických pulzech)** na úrovni jednotlivých alel.

<!-- -->
