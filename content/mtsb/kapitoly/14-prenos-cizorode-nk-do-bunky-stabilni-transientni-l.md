# Přenos cizorodé NK do buňky, stabilní/ transientní linie, biopharming

### 1. Důvody pro přenos cizorodé NK a přehled technik

Vnášení exogenní DNA nebo RNA do eukaryotických buněk je základním nástrojem funkční genomiky a biomedicíny.

**Hlavní důvody přenosu:**

1.  **Over-exprese:** Zesílení exprese sledovaného genu.

2.  **Silencing (Knockdown):** Potlačení exprese genu pomocí RNA interference (siRNA, shRNA, miRNA).

3.  **Exprese reportérového konstruktu:** Studium aktivity promotorů (např. luciferázový reportér).

4.  **Exprese fúzních proteinů:** Sledování lokalizace pomocí fluorescenčních tagů (GFP a jeho varianty).

5.  **Exprese mutantních proteinů:** Funkční studie konstitutivně aktivních nebo dominantně-negativních mutací.

**Přehled metodik přenosu:**

- **Biochemické metody:** DEAE-dextran (polykationtový polymer, nevhodný pro stabilní transfekci), Kalcium-fosfátová metoda (sraženina CaCl2 a Na3PO4, velmi levná pro transientní i stabilní expresi) a **Lipofekce** (syntetické analogie fosfolipidů enkapsulující NK do lipozomů, vysoká účinnost pro DNA, RNA, siRNA i YAC).

- **Fyzikální metody:** **Elektroporace** (elektrické impulsy vytvářející dočasné póry v membráně), **Nucleofection** (*Amaxa Nucleofector* doručující NK přímo do jádra), **Mikroinjekce** (přímé vpravení do embryonálních kmenových buněk či oocytů), **Biolistické nastřelování (Gene gun)** a **MATra** (*Magnet Assisted Transfection* využívající magnetické nanočástice *MagTag* v magnetickém poli).

- **Virální metody (Transdukce):** Využití rekombinantních virů (lentiviry, adenoviry, AAV); NK se nejprve zabalí do virálních částic v balicích liniích (např. HEK293T). Sice mají vysokou účinnost doručení přímo do jádra, ale příprava je pracná a kapacita vektoru je omezená (např. u AAV max. cca 4,5 kb).

### 2. Transientní vs. Stabilní transfekce

Podle toho, zda vnesená nukleová kyselina zůstává volně v cytosolu/jádře, nebo se začlení do chromozomální DNA, rozlišujeme dva typy línií:

Transfekce/Transdukce ───┬── Transientní (dočasná; trvá 24–72 h, plasmid se dělením ztrácí)

└──Stabilní (trvalá; 1 z 10<sup>4</sup>buněk integruje DNA do genomu; vyžaduje selekční tlak)

**A. Transientní (dočasná) transfekce**

- Plasmidová DNA nebo RNA je vnesena do buněk pouze dočasně a **neintegruje se do genomu**.

- Většina buněčných linií má poločas zdvojení 12–72 hodin; při postupné proliferaci se plasmid nepředává do všech dceřiných buněk a postupně se "ztratí".

- Exprese trvá typicky **24–72 hodin**. Je ideální pro rychlé funkční testy, reportérové eseje a krátkodobé over-exprese.

**B. Stabilní transfekce**

- Pouze přibližně **1 z 10<sup>4</sup> buněk** náhodně integruje vektorovou DNA přímo do svého genomu.

- Ke získání čisté stabilní linie je nutné použít **selekční tlak** pomocí selekčních médií s antibiotiky. Plasmid musí nést gen rezistence vůči danému antibiotiku:

  - **Geneticin (G418 / Neomycin):** Selekce přes gen *NPT-II* (*neomycin phosphotransferase-II*).

  - **Hygromycin B:** Selekce přes gen rezistence *hph*.

  - **Puromycin:** Selekce přes gen rezistence *pac*.

  - **Blasticidin:** Selekce přes geny *bsr* a *BSD*.

  - **Zeocin:** Měďnatý glykopeptidový chelát, selekce přes gen *Sh ble*.

- Pokud se do buňky vnáší současně expresní vektor i reportérový plasmid, uplatňuje se **dvojí rezistence**.

**Otázka linearizace vektoru před stabilní transfekcí:**

- **Nelinearizovaný (kruhové) plasmid:** Snadněji proniká do buňky, avšak při náhodném "otevření" v buňce může dojít k porušení kódující sekvence (cDNA), promotoru nebo polyA konce.

- **Linearizovaný plasmid:** Dostává se do buňky o něco hůře, ale jelikož má definované konce, nehrozí náhodné rozštěpení uvnitř funkční cDNA. Začlenění do genomu je v obou případech náhodné.

### 3. Molekulární farmaření (Molecular Pharming / Biopharming)

**Molekulární farmaření** je biotechnologická metoda, která využívá geneticky modifikované organismy (rostliny, zvířata nebo mikroorganismy) jako "biologické továrny" pro produkci farmaceutických a průmyslových proteinů, protilátek, vakcín a dalších cenných biomolekul. Přeměňuje živé systémy na bioreaktory pro výrobu sloučenin, které je obtížné nebo drahé syntetizovat klasickou chemickou cestou.

**Příklady z přednášek:**

1.  **ZMapp:** Experimentální léčivo tvořené směsí tří monoklonálních protilátek použité během epidemie eboly; bylo vyráběno v geneticky modifikovaných **rostlinách tabáku** (*Nicotiana benthamiana*).

2.  **rbST (rekombinantní bovinní somatotropin):** Gen pro růstový hormon z genomu krávy naklonovaný do baktérií. Hormon zvyšuje produkci mléka u krav (aplikuje se subkutánně jednou za 14 dní; schváleno v USA). Jde o stravitelnou bílkovinu bez vlivu na kvalitu mléka či masa.

3.  **Další vyvíjené produkty:**

    - *Hormony a enzymy:* Inzulín, lidský růstový hormon (somatotropin).

    - *Krevní deriváty:* Lidský sérumalbumin (HSA), hirudin (antikoagulant).

    - *Vakcíny:* Recombinantní vakcíny proti hepatitidě B a vzteklině.

    - *Technické bílkoviny:* Syntéza extrémně pevných **pavoučích vláken** v mletém mléce transgenních koz nebo v rostlinách.

### 💬 Tipy do vědecké debaty u kolokvia

1.  **Riziko pozičního efektu u stabilní transfekce:** Zdůrazni, že náhodná integrace plasmidu u stabilní transfekce může vést k tzv. **pozičnímu efektu** – zavedená DNA se může začlenit do heterochromatinu (kde bude utlumena neboli *silenced*), nebo naopak narušit esenciální tumor-supresorový gen. Moderním řešením je cílený knock-in do tzv. *safe-harbor* lokusů (např. *AAVS1*) pomocí CRISPR-Cas9.

2.  **Výhody rostlinných systémů (Molecular Pharming) oproti živočišným:** Při debatě o biopharmingu uveď, proč se tak často využívá tabák (jako u ZMapp): Rostlinné systémy **neobsahují lidské patogeny (viry, priony)**, což výrazně zvyšuje bezpečnost a snižuje náklady na purifikaci oproti kultivaci v živočišných buňkách či bioreaktorech.

3.  **Volba mezi transientní a stabilní linií pro screening:** Pro rychlé testování velkých knihoven sloučenin (*High-Throughput Screening* – HTS) jsou ideální **stabilní linie** s reportérovým genem, protože zaručují konstantní hladinu exprese mezi jednotlivými pasážemi a jamkami na razantně vyšší reprodukovatelnosti než opakovaná transientní lipofekce.

<!-- -->
