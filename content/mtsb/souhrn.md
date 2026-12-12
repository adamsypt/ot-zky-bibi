# MTSB – tematický souhrn ke zkoušce

> Zkrácená verze rozdělená do **8 tematických celků** (ne po 25 otázkách). Každý celek slučuje otázky, které spolu souvisí. Úplnou podrobnou verzi (po jednotlivých otázkách) najdeš v druhém souboru ke stažení.

---

## 1. Klíčové Nobelovy objevy (CRISPR, mRNA vakcíny, miRNA)

**CRISPR-Cas9 – NC za chemii 2020** (Charpentier, Doudna; spolupráce M. Jínek). Programovatelné „molekulární nůžky" odvozené z adaptivní imunity bakterií. *(Princip a využití → celek 7.)*

**mRNA vakcíny – NC za fyziologii/medicínu 2023** (Karikó, Weissman):
- Myšlenka: vnést syntetickou mRNA kódující antigen (např. Spike SARS-CoV-2) → tělo si imunogen vyrobí samo, bez integrace do genomu.
- Problém: nemodifikovaná mRNA budí silný zánět (přes Toll-like receptory).
- Řešení: záměna uridinu za **pseudouridin** → potlačí zánět a zvýší translaci. Doručení v **lipidových nanočásticích (LNP)**, které chrání mRNA před RNázami.

**microRNA – NC 2024** (Ambros, Ruvkun): objev miRNA jako posttranskripčního regulátoru. *(→ celek 7.)*

**Další NC z materiálů (stručně):** Röntgen (RTG 1901) · Watson/Crick/Wilkins (dvoušroubovice 1962) · Sanger+Gilbert (sekvenování DNA 1980) · Köhler/Milstein (monoklonální protilátky 1984) · Mullis (PCR 1993) · Fenn/Tanaka (MS/MALDI 2002) · Shimomura/Chalfie/Tsien (GFP 2008) · Dubochet/Frank/Henderson (kryo-EM 2017) · Smith/Winter (fágový displej 2018) · Bawendi/Brus/Ekimov (kvantové tečky 2023) · Baker/Hassabis/Jumper (design proteinů, AlphaFold 2024).

---

## 2. Optické metody: luminiscence, fluorescence, značky

### Princip
- **Luminiscence** = vyzáření světla jako přebytek nad teplotním zářením; excitace a emise jsou oddělené děje.
- **Fluorescence** (fotoluminiscence): foton excituje elektron (S0→S1), část energie se ztratí jako teplo (vibrační relaxace), zbytek se vyzáří jako foton. Proto má **emise vždy delší vlnovou délku / nižší energii** než excitace = **Stokesův posuv** (nutný k oddělení filtry). Emise trvá ~10⁻⁹–10⁻⁸ s.
- **Photobleaching** = nevratné zničení fluoroforu opakovanou excitací za přítomnosti O2.

### Vnitřní vs. vnější fluorescence
- **Vnitřní (nativní):** aromatické AMK – **tryptofan** (dominantní fluorofor), tyrosin, fenylalanin; kofaktory NADH, FAD.
- **Vnější:** přidané fluorofory. **Značka (tag)** se váže **kovalentně**; **sonda** se váže **nekovalentně** a mění signál podle mikroprostředí (pH, ionty).

### Fluorofory
- **Organická barviva:** FITC, rhodamin, Cy3/Cy5, Alexa – malá, ale podléhají photobleachingu.
- **GFP** (z medúzy *Aequorea victoria*; Shimomura/Chalfie/Tsien, NC 2008): chromofor vzniká **autokatalyticky** ze sekvence **Ser65-Tyr66-Gly67** v beta-barelu, bez enzymů, ale **vyžaduje O2**. Tsien vytvořil barevné varianty (YFP, CFP, mCherry).
- **Kvantové tečky (QD):** anorganické nanočástice 2–10 nm (NC 2023). Barvu emise určuje **fyzická velikost** (kvantové uvěznění): menší = modrá, větší = červená. Úzká symetrická emise, široká excitace, fotostabilní.

### Přístroje
- **Epifluorescenční mikroskop:** **dikroické zrcadlo** odděluje excitační a emisní světlo.
- **Konfokální (CLSM):** **pinhole** blokuje rozostřené světlo → optické řezy, 3D.
- **Průtokový cytometr / FACS:** měří **FSC** (velikost), **SSC** (granularitu) a fluorescenci; FACS třídí buňky.
- **Microarray skener:** kanály **Cy3/Cy5**.

### Metody dynamiky
- **FRET:** bezradiační přenos energie z donoru na akceptor na **<10 nm** při **překryvu spekter** → zhášení donoru. Studium interakcí a konformací; biosenzory (CFP+YFP). **TR-FRET** s cheláty lanthanoidů potlačí autofluorescenci.
- **FRAP:** lokální vybělení a měření **obnovy fluorescence** → difúze a mobilita proteinů (např. Rab5a).

### Chemiluminiscence a bioluminiscence
- **Chemiluminiscence:** světlo z exotermické reakce („studené světlo", bez tepla).
- **Bioluminiscence:** enzymaticky katalyzovaná chemiluminiscence. **Luciferin** (substrát) + **luciferáza** (enzym) + O2; kofaktory ATP, Ca²⁺. Vysoký kvantový výtěžek.
- **Aequorin** (fotoprotein s coelenterazinem) po vazbě **Ca²⁺** emituje modré světlo → bezradiačně předá GFP (zelená).
- **Využití:** reporterové eseje (luciferáza úměrná aktivaci promotoru), **BRET** (donor = luciferáza), **Western blot** (HRP + luminol), forenzní **luminolový test** (krev, Fe²⁺), **RealTime-Glo** (NanoLuc + furimazin, kontinuální viabilita až 72 h).
- **Hlavní výhoda luminiscence oproti fluorescenci:** žádné vnější osvícení → **prakticky nulové pozadí** (bez autofluorescence a photobleachingu).

### Pokročilé tagy
- **FAST tag** (~14 kDa): reverzibilně váže fluorogen, funguje i **anaerobně** (na rozdíl od GFP).
- **SunTag / MoonTag** (zesílení signálu scFv/nanobody-GFP), **MS2/MCP, PP7** (značení RNA) → sledování jednotlivých molekul. *(→ celek 5.)*

---

## 3. Separační a hybridizační metody

### Elektromigrační (dělení v elektrickém poli dle velikosti, náboje, tvaru)
- **Agarózový gel:** DNA/RNA migrují k anodě **dle velikosti** (konstantní záporný náboj na délku); vizualizace interkalátory (**ethidium bromid**). Použití: kontrola DNA, Southern/Northern blot.
- **PAGE / SDS-PAGE:** jemné póry, vysoké rozlišení. **SDS** denaturuje a dá uniformní náboj → dělení **jen dle molekulové hmotnosti** (→ Western blot). **Nativní PAGE** zachová konformaci → **EMSA** (gel shift, protein-DNA vazba). Denaturující PAGE pro RNA → RPA.
- **2D elektroforéza:** 1. rozměr **IEF** (dle **isoelektrického bodu pI**) + 2. rozměr **SDS-PAGE** (dle MW); spoty se identifikují **MALDI-TOF MS**.
- **Kapilární elektroforéza:** automatizace Sangerova sekvenování.

### Hybridizace
- **Princip:** komplementární ssDNA/ssRNA tvoří duplex (**G-C 3 vodíkové můstky**, A-T/U 2). Denaturace (95 °C) → renaturace se značenou sondou.
- **Stringence:** vyšší teplota = vyšší **specifita**; ionty (SSC) stabilizují duplex; formamid snižuje Tm.
- **Sonda** = známý značený úsek NK. Typy: oligonukleotidové (SNP), cDNA (geny), lokusové (FISH). Značení: radioaktivní (³²P), enzymatické/antigenní (**DIG**, biotin), fluorescenční (FITC, Cy), **TaqMan** (fluorofor 5′ + zhášeč 3′).

### Hybridizační metody
- **Southern blot** (DNA), **Northern blot** (RNA) – separace → transfer na membránu → UV-crosslink → hybridizace sondou.
- **FISH:** sondy přímo na buňkách/chromozomech. **Interfázní jádra** = rychlá diagnostika bez kultivace; **metafázní** = mapování. Klinika: **trisomie 21**, amplifikace **HER2**, fúzní gen **BCR-ABL** (CML).
- **DNA microarray:** na čipu jsou **známé sondy**, hybridizuje značená cDNA (Cy3 kontrola / Cy5 vzorek) → exprese tisíců genů.
- **qPCR s TaqMan sondou:** 5′ exonukleáza *Taq* polymerázy odštěpí fluorofor od zhášeče → signál úměrný množství DNA. Alternativa **SYBR Green** (interkaluje do jakékoli dsDNA).

---

## 4. Buněčné kultury (typy, kultivace, 2D/3D, viabilita)

### Typy dle životnosti
- **Primokultury:** přímo z tkáně, fyziologicky věrné, ale omezená životnost.
- **Diploidní kmeny:** normální karyotyp; po **Hayflickově limitu (40–50 pasáží)** senescence (zkracování telomer).
- **Imortalizované linie:** z nádorů nebo transformací. **SV40 Large T** inaktivuje **p53 a Rb** + aktivuje telomerázu. Příklady: **HeLa** (1. lidská, 1951), **HepG2** (nízké CYP450) vs **HepaRG** (vysoké CYP450 – vhodná pro metabolismus léčiv). Depozitáře ATCC, ECACC.

### Typy dle kultivace
Adherentní (monovrstva), suspenzní (krevní, HL-60), imobilizované (bioreaktory), **3D** (sféroidy, organoidy).

### Kultivace
- **Média:** od EBSS; **DMEM** (adherentní), **RPMI-1640** (suspenzní); doplňky **FBS** (sérum), **ITS** (inzulín-transferin-selen), glutamin.
- **pH 7,2–7,4:** systém CO2/HEPES, indikátor **fenolová červeň**.
- **Pasážování:** PBS → **trypsin + EDTA** (EDTA vychytá Ca²⁺ nutný pro kadheriny) → inaktivace sérem → vysazení v nižší hustotě.
- **Kontaminace:** nejrizikovější **mykoplazmata** (neviditelné světelným mikroskopem) → detekce **Hoechst 33258** nebo PCR.

### 2D vs. 3D
- **2D:** ploché, ztráta polarity, levné, snadná vizualizace; nízká fyziologická relevance.
- **3D:** buňky komunikují s **ECM přes integriny**.
  - **Sféroidy:** zónování – proliferující periferie, quiescentní zóna, **nekrotické jádro** (u průměru >200 µm; napodobuje avaskulární nádor).
  - **Organoidy:** **samoorganizující se** mini-orgány z kmenových buněk (**PDO** z biopsie / **iPSC**) v matrici **Matrigel**.
  - **Organs-on-Chip:** přidávají průtok a mechanické namáhání.
- Aplikace 3D: **personalizovaná onkologie** (testování léčiv na organoidech pacienta).

### Použití kultur
Výzkum, testování toxicity (**IC50** = koncentrace pro 50% inhibici; nižší = toxičtější), výroba biologik a vakcín, klinická genetika, regenerativní medicína.

### Testování viability (eseje dle organely)
- **Mitochondrie:** **MTT** (dehydrogenázy redukují na formazán; falešná pozitivita u polyfenolů), **resazurin→resorufin** (netoxický), **JC-1** (membránový potenciál: červené agregáty ↔ zelený monomer při depolarizaci).
- **Lysosomy:** **Neutral Red** (akumulace v kyselých lysosomech).
- **Membrána/cytosol:** **LDH leakage** (únik enzymu = poškození membrány), **Trypan Blue** (barví mrtvé), CASY.
- **Jádro:** **BrdU** (inkorporace do DNA v **S-fázi** = proliferace), CellTox Green.
- **End-point vs. real-time:** MTT/LDH buňky zničí; **RealTime-Glo** měří kontinuálně až 72 h (vhodné i pro 3D).

---

## 5. Centrální dogma, sledování transkripce a translace

### Centrální dogma (Crick, 1958)
Tok informace: **replikace** (DNA→DNA), **transkripce** (DNA→RNA), **translace** (RNA→protein).
Výjimky/doplňky:
- **Reverzní transkripce** (RNA→DNA; Temin, Baltimore – retroviry, telomeráza).
- **RNA→RNA** (RNA-dependentní RNA polymeráza u RNA virů).
- **ncRNA** (miRNA, lncRNA…), **priony** (protein→protein, Prusiner), **epigenetika** (metylace DNA, modifikace histonů).

### Sledování transkripce (transkriptomika)
- **Hybridizace:** Northern blot (+ velikost a sestřih transkriptu), microarray, RPA.
- **PCR:** RT-PCR; **qRT-PCR** (SYBR Green nespecifické / TaqMan specifické).
- **Reporterové eseje:** promotor před reportérový gen – **luciferáza**, GFP, **β-galaktosidáza (lacZ)**, CAT.
- **MS2/MCP:** fluorescenční sledování **jedné molekuly RNA** → transkripce probíhá v **pulzech (burstech)**.

### Sledování translace
- **Jednotlivé molekuly v živé buňce:** **SunTag** (pole epitopů GCN4 + scFv-GFP), **MoonTag** (nanobody), **FAST tag** (anaerobní), v kombinaci se značením mRNA (**MS2/PP7**).
- **Reporterové eseje** (luciferáza/GFP; stanovení EC50/IC50).
- **Fágový displej** (Smith, NC): protein vystaven na povrchu fága → selekce protilátek (**Adalimumab**).
- **Analytika:** Western blot (SDS-PAGE + protilátky), **MALDI-TOF MS / proteomika**.

---

## 6. Přenos nukleových kyselin do buňky

### Důvody
Over-exprese, **knockdown** (siRNA/shRNA/miRNA), reportérové konstrukty, fúzní proteiny (GFP/FLAG), funkční studie mutantů, **editace genomu**, genová terapie a vakcíny, **biopharming**.

### Metody (NK neprojde membránou kvůli zápornému náboji)
- **Biochemické:** **lipofekce** (kationické lipidy + NK = **lipoplexy**, vstup endocytózou/fúzí; přenáší DNA, RNA, siRNA i YAC), kalcium-fosfátová sraženina, DEAE-dextran.
- **Fyzikální:** **elektroporace / nukleofekce** (póry; nukleofekce doručí NK **přímo do jádra** i u těžkých buněk), **mikroinjekce** (oocyty), **gene gun** (rostliny se stěnou), MATra (magnetické částice).
- **Virální (transdukce):** lenti-/adeno-/**AAV**; viry se balí v liniích (HEK293T). Účinnost **~100 %**, i do nedělících se buněk; **AAV má limit ~4,5 kb** (→ malá SaCas9).

### Transientní vs. stabilní
- **Transientní:** plasmid epizomálně, efekt **24–72 h**.
- **Stabilní:** ~**1 z 10⁴** buněk integruje DNA; nutný **selekční tlak** antibiotikem – **G418/neomycin** (gen *neo/NPT-II*), hygromycin (*hph*), puromycin (*pac*), blasticidin (*bsr*), zeocin (*Sh ble*).
- **Linearizace** vektoru chrání cDNA před náhodným rozštěpením. **Poziční efekt** (náhodná integrace umlčí/naruší gen) → řešení cílený knock-in do **safe-harbor** lokusu (**AAVS1**).

### Lipofekce vs. virální transdukce
- **Lipofekce:** rychlá, levná, bez integrace; selhává u primokultur a neuronů. **LNP = in vivo lipofekce** (mRNA vakcíny).
- **Viry:** nejvyšší účinnost, do jádra, stabilní integrace (lentivirus); pracná příprava, imunogenita, kapacitní limit.
- Pro primární T-lymfocyty/neurony → **lentivirus / nukleofekce**.

### Biopharming (organismus jako bioreaktor)
**ZMapp** proti ebole (tabák *Nicotiana*), **rbST** (bovinní somatotropin), HSA, hirudin, pavoučí hedvábí.

---

## 7. Editace genomu a ovlivnění genové exprese

### Dvě úrovně
- **DNA** (gene editing): trvalé, dědičné změny.
- **RNA** (posttranskripční): dočasná regulace množství/translace mRNA.

### Programovatelné nukleázy
| Nástroj | Rozpoznání | Štěpení |
|---|---|---|
| **ZFN** | zinkový prst, **3 bp**/modul | **FokI** |
| **TALEN** | TAL modul, **1 bp**/modul (z *Xanthomonas*) | **FokI** |
| **CRISPR-Cas9** | **sgRNA** (20 nt) | **Cas9** (HNH + RuvC) |

**FokI** štěpí jen jako **dimer** → ZFN/TALEN se vnáší v páru (bezpečnostní pojistka proti off-target).

### CRISPR-Cas9
- **Původ:** adaptivní imunita prokaryot; 3 fáze – **adaptace** (Cas1-2 vloží spacer), **exprese** (crRNA + tracrRNA), **interference** (Cas9 štěpí cíl).
- **Složky:** **Cas9** (domény **HNH** = komplementární vlákno, **RuvC** = nekomplementární), **sgRNA** = fúze **crRNA** (20-nt spacer) + **tracrRNA**, **PAM** (NGG) – bez něj Cas9 neštěpí.
- **Reparace DSB:** **NHEJ** (chybová → indely → **knockout**), **HDR** (s donorní DNA → **knock-in** / oprava; probíhá v S/G2).
- **Doručení:** plasmid / mRNA / **RNP** (protein + sgRNA). **RNP = nejnižší off-target** (rychle se odbourá); elektroporace; pro AAV se volí malá **SaCas9**.

### Modifikace Cas9 (editace bez/šetrně ke zlomům)
- **nCas9 (nickáza):** štěpí jen 1 vlákno; **dual-nickase** snižuje off-target.
- **Base editor:** nCas9 + **deamináza** → přímá záměna báze (**C→T**) **bez DSB**.
- **Prime editor:** nCas9 + **reverzní transkriptáza** + **pegRNA** → přesné inzerce/delece/substituce bez DSB.
- **dCas9** („mrtvá", mutace v obou doménách, neštěpí, jen cílí):
  - **CRISPRi** (+ KRAB) = útlum transkripce; **CRISPRa** (+ VP64) = aktivace.
  - **Epigenetická editace** (DNMT3A, Tet1, p300 – metylace/acetylace).
  - **CRISPR imaging** (dCas9-GFP).

### Ovlivnění na úrovni RNA
- **RNAi:** **siRNA** (100% komplementární → degradace v **RISC**), **shRNA** (vektorová, zpracuje Dicer).
- **Cas13** cílí na **RNA**; **ASO** blokují translaci.
- **miRNA** (NC 2024): endogenní 21–23 nt; **pri-miRNA** → (Drosha/DGCR8) → **pre-miRNA** → (export, Dicer) → RISC (**Argonaute**). Váže se **nedokonale** v **3′ UTR** (seed) → represe translace a degradace mRNA. **Jedna miRNA reguluje stovky mRNA.**
- **Knockout vs. knockdown:** esenciální gen nelze knockoutnout (smrt) → volí se **knockdown** (siRNA / CRISPRi).

### Použití a vize
- **Monogenní choroby:** **DMD** (dystrofin), **Huntington** (zmnožení CAG v *HTT*), **srpkovitá anémie** (záměna **Glu→Val** na 6. pozici β-hemoglobinu).
- **Ex vivo** (úprava buněk a transplantace zpět) vs. **in vivo** (AAV/LNP).
- **Xenotransplantace** (desítky úprav prasečího genomu), **gene drive** (sterilizace komárů).
- **Etika:** **germline editing** (dědičný zásah) – případ **He Jiankui** (editace *CCR5* u embryí) → přísná regulace.

---

## 8. Mitochondrie, endosymbióza a odchylky translace

### Endosymbióza (Lynn Margulis)
- **Primární:** pohlcení **alfa-proteobakterie** → **mitochondrie** (2 membrány); pohlcení **cyanobakterie** → **primární plastid** (2 membrány).
- **Sekundární:** pohlcení eukaryotické řasy → komplexní plastid (**3–4 membrány** + **nukleomorf**).
- **Terciární:** pohlcení sekundární řasy.
- **EGT** (endosymbiotický přenos genů): většina genů symbionta přešla do jádra → proteiny se musí **importovat zpět**.

### Kanonická mitochondrie
- Funkce: Krebsův cyklus, β-oxidace, **OxFOS**, biosyntéza **Fe-S center**, hemu, teplo, apoptóza (cytochrom c).
- **Lidská mtDNA:** kruhová, 16 569 bp, **37 genů** (2 rRNA + 22 tRNA + **13 OxFOS** polypeptidů).
- *Reclinomonas americana:* zpomalená evoluce (mtDNA ~100 genů v bakteriálním pořadí).

### Kontinuum redukce (MRO – organely odvozené z mitochondrie)
| Organela | Příklad | Charakteristika |
|---|---|---|
| Fakultativně anaerobní mt | *Ascaris*, *Euglena* | akceptor **fumarát** místo O2 |
| **Hydrogenosomy** | *Trichomonas* | ATP **substrátovou fosforylací** + **H2**; bez genomu |
| **Mitosomy** | *Giardia*, *Entamoeba* | jen **ISC** (biosyntéza Fe-S); bez ATP |
| Redukovaná mt | *Paratrimastix* | methioninový cyklus; mapováno metodou **LOPIT** |
| Úplná ztráta | **Monocercomonoides** | ztratil mt i MRO; Fe-S přes **SUF** (horizontální přenos genů) |

### Genom a ribozomy organel
- **Kinetoplast** (Trypanosoma): síť **maxikroužků** (geny) a **minikroužků** (gRNA pro RNA editing).
- **Nukleomorf:** zakrnělé jádro pohlcené řasy (Cryptophyta, Chlorarachniophyta), 3 chromozomy v periplastidovém prostoru.
- Ribozomy: **70S** (organely, prokaryotické) vs **80S** (cytosol).

### Transport proteinů do organel
- **Mitochondrie:** komplexy **TOM** + **TIM** (+ SAM pro beta-barel, sTim/MIA).
- **Primární plastid:** **TOC + TIC**.
- **Sekundární plastid (4 membrány):** bipartitní signál + mašinerie **SELMA** (z ERAD) + TOC/TIC.
- **Apikoplast** (nefotosyntetický plastid u *Plasmodium*): zachován kvůli biosyntéze **isoprenoidů, MK a hemu** → terč antiparazitik.
- I **MRO bez genomu** si zachovaly importní mašinerii (TOM/TIM).

### Odchylky genetického kódu a translace
- **Mitochondriální kód:** **TGA = Trp** (ne STOP), ATA = Met, AGA/AGG = STOP.
- **mPACT:** 14. mitochondriální protein **CYTB-187AA** je translatován **cytosolickými ribozomy** (standardní kód) a importován zpět; ovlivňuje samičí plodnost.
- **Blastocrithidia nonstop:** přerazení **všech 3 STOP kodonů** na smysluplné (UAG/UAA→Glu, UGA→Trp) + mutace **eRF1**.
- **Read-through terapie:** ~**11 % genetických chorob** je z předčasného STOP kodonu (**PTC**) → **Ataluren** / suppressorové tRNA umožní „přečíst" PTC a obnovit plný protein (CF, DMD).
