# Buněčné kultury – testování viability buněk (princip a alespoň 3 metody – každá cílená na odlišnou buněčnou organelu)

### 1. Základní princip testování viability a cytotoxicity

Testování viability buněk a cytotoxicity látek sleduje odpověď buněčné populace na působení xenobiotik, léčiv, polutantů či genetických modifikací (knock-outů).

- **Dose-Response závislost a stanovení IC50:** Sleduje se koncentrační závislost účinku (obvykle v logaritmické řadě koncentrací), která má typicky sigmoidní průběh. Klíčovým výstupem je hodnota **IC20** (*half maximal inhibitory concentration*), což je koncentrace látky, při které dochází k **50% inhibici dané biologické aktivity** či k **50% buněčnému poškození**. Čím nižší je hodnota IC50, tím je látka toxičtější.

- **Detekční signály:** Měření se provádí absorbančně (spektrofotometrie), fluorescenčně nebo bioluminiscenčně, často v automatizovaném formátu 96-jamkových destiček.

- **Strategie targetování organel:** Protože různé cytotoxické látky zasahují odlišné subcelulární struktury, volí se eseje cílené na specifické organely a jejich funkční či strukturální integritu.

### 2. Metody testování viability cílené na různé buněčné organely

**A. MITOCHONDRIE – MTT test (a Resazurinový test)**

Mitochondrie jsou centrem energetického metabolismu a buněčného dýchání; porucha jejich enzymatické výbavy je přímým ukazatelem ztráty viability.

- **Principiální mechanismus MTT testu:**

  1.  Test využívá žlutou tetrazoliovou sůl **MTT** \[3-(4,5-dimethylthiazol-2-yl)-2,5-diphenyltetrazolium bromid\].

  2.  Živé buňky s aktivním metabolizmem redukují pomocí **mitochondriálních dehydrogenáz a reduktáz** žlutou formu MTT na nerozpustné modrofialové krystaly **formazánu**.

  3.  Po 2–4 hodinách inkubace se buňky zlyzují a vzniklý formazán se rozpustí v organickém rozpouštědle (např. DMSO s amoniakem).

  4.  Spektrofotometricky se odečte absorbance – míra konverze MTT na formazán je **přímo úměrná procentu živých metabolicky aktivních buněk**.

- **Alternativní mitochondriální eseje:**

  - **Resazurin assay (Alamar Blue):** Nefluorescenční modrý resazurin je mitochondriálními reduktázami (využívajícími NADH/NADPH) redukován na růžový **resorufin**, který silně fluoreskuje (Ex 560 / Em 590 nm). Na rozdíl od MTT není resazurin toxický a nevyžaduje solubilizaci DMSO.

  - **JC-1 barvení:** Sonda pro měření **mitochondriálního membránového potenciálu** Δψ V polarized/funkčních mitochondriích tvoří červeně fluoreskující J-agregáty, při depolarizaci se uvolňuje do cytosolu jako zeleně fluoreskující monomer.

**B. LYSOSOMY – Test akumulace neutrální červeně (Neutral Red Uptake)**

Lysosomy udržují kyselé prostředí díky aktivním protonovým pumpám (V-ATPase). Schopnost buňky akumulovat látky v lysosomech závisí na udržení tohoto pH gradientu a intaktnosti lysosomální membrány.

- **Principiální mechanismus:**

  1.  **Neutrální červeň (NR)** je slabě bazický pH indikátor.

  2.  Unabitá forma NR proniká pasivní difúzí skrze plazmatickou membránu a v **lysosomech** je díky nízkému pH konvertována na protonovanou formu se sytě červeným zbarvením, která zůstává v lysosomech zachycena.

  3.  Mrtvé nebo poškozené buňky nedokáží uplatnit tento retenční mechanismus a lysosomální gradient se hroutí.

  4.  Míra zbarvení se vyhodnocuje mikroskopicky nebo spektrofotometricky po rozvolnění buněk a vyextrahování barviva z lysosomů.

**C. PLAZMATICKÁ MEMBRÁNA A CYTOSOL – LDH Leakage assay (a Trypan Blue)**

Integrita plazmatické membrány zamezuje nekontrolovanému úniku intracelulárních složek do okolí i vstupu cizorodých látek do cytosolu.

- **Principiální mechanismus LDH assay (Leakage enzymů):**

  1.  Při poškození integrity plazmatické membrány (např. tenzidy, lipidovou peroxidací či nekrózou) dochází k **úniku intracelulárních enzymů z cytosolu do kultivačního média**.

  2.  Jako marker se stanovuje aktivita stabilního cytosolického enzymu **Laktátdehydrogenázy (LDH)** přítomného v odebraném médiu vně buněk.

  3.  LDH katalyzuje přeměnu pyruvátu a NADH na laktát a NAD+. Reakce se odečítá spektrofotometricky podle úbytku NADH (absorbance při 340 nm).

  4.  Nárůst aktivity LDH v médiu přímo odpovídá míře membránového poškození buněk.

- **Alternativní membránové eseje:**

  - **Trypan Blue Exclusion Test:** Živé buňky s neporušenou membránou barvivo nevpustí uvnitř (vypumpují jej), zatímco dead buňky mají modře zbarvenou cytoplazmu.

  - **CASY technologie:** Využívá efektu *Electrical Current Exclusion (ECE)* – živé buňky s neprostupnou membránou nevedou elektrický proud a přístroj měří jejich reálný objem, zatímco mrtvé buňky s narušenou membránou proud propouštějí a zobrazí se pouze ve velikosti svého jádra.

**D. JÁDRO (NUCLEUS) – BrdU proliferační test (a CellTox Green)**

Buněčné jádro je místem replikace DNA a řízení proliferace; poškození jaderné syntézy vede k zastavení buněčného cyklu a cytotoxické inhibici.

- **Principiální mechanismus BrdU assay:**

  1.  **Bromdeoxyuridin (BrdU)** je syntetický nukleosidový analog thymidinu.

  2.  Při kultivaci se BrdU inkorporuje do nově syntetizované genomické DNA v jádře během S-fáze buněčného cyklu.

  3.  Po fixaci a denaturaci DNA se inkorporovaný BrdU detekuje pomocí **specifických fluorescenčně značených protilátek (anti-BrdU)**.

  4.  Intenzita fluorescence (měřená mikroskopicky nebo průtokovým cytometrem FACS) udává podíl proliferujících buněk. Inhibice inkorporace BrdU signalizuje cytotoxický účinek látky na replikaci v jádře.

- **Alternativa pro jádro – CellTox Green:** Nepermeabilní interkalační barvivo, které proniká pouze do umírajících buněk s narušenou membránou a vysoce fluoreskuje po vazbě na **dsDNA v jádře**.

**Přehledový souhrn organelových esejí pro kolokvium:**

![](img/image9.png)

Diskuse:

- **MTT a falešná pozitivita (Artefakty):** Silně redukující látky (např. polyphenoly) mohou konvertovat MTT na formazán přímo chemicky bez účasti buněk. MTT navíc neodliší buněčnou smrt od pouhého metabolického útlumu.

- **End-point vs. Real-Time:** MTT či LDH vzorek zničí (lytické testy). Moderní eseje (**RealTime-Glo MT**) využívají netoxický pro-substrát, což umožňuje **kontinuální měření stejných buněk po dobu až 72 h**.

- **Potřeba Multiplexingu:** Jedna organela nestačí pro určení typu buněčné smrti. Tenzidy způsobí okamžitý únik **LDH** z plazmatické membrány (nekróza), zatímco cytostatika nejprve zastaví replikaci DNA v jádře (**BrdU**), aniž by membrána hned praskla.

- **Limity u 3D kultur:** U 3D sféroidů naráží MTT na špatnou penetraci činidla a obtížné rozpouštění formazánu v hydrogelu – pro 3D je nutné volit bioluminiscenční eseje.
