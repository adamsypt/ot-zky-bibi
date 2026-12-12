# Kontrolní systém buněčného cyklu

Srdcem kontrolního systému jsou cyklin-dependentní kinázy (CDK), jejichž aktivita je řízena vazbou cyklinů (nebo proteinů Ringo/Speedy), aktivační i inhibiční fosforylací, vazbou inhibitorů (CKI) a nevratnou ubikvitin-dependentní proteolýzou prostřednictvím komplexů SCF a APC/C.

## 3-0 až 3-4 Cyklin-dependentní kinázy, cykliny, Ringo/Speedy a CAK

- **Klasifikace cyklinů:** Cykliny obsahují konzervované helikální jádro (cyclin box) a dělí se do čtyř funkčních tříd: G1-cykliny, G1/S-cykliny, S-cykliny a M-cykliny.

- **Strukturní aktivace CDK a role CAK:** Samotná CDK je neaktivní (T-smyčka blokuje aktivní místo). Vazba cyklinu přeskupí aktivní místo, ale plná katalytická aktivita vyžaduje fosforylaci T-smyčky kinázou CAK (CDK-activating kinase). U živočichů komplex CDK7–CycH–Mat1 plní dvojí roli: aktivuje CDK i fosforyluje C-terminální doménu (CTD) RNA polymerázy II pro bazální transkripci. U S. cerevisiae jsou tyto role odděleny: Kin28–Ccl1–Tfb3 reguluje transkripci a Cak1 aktivuje CDK. U S. pombe zastává obě role Mcs6–Mcs2–Pmh1, zatímco Csk1 funguje jako CAK.

- **Ringo/Speedy proteiny (nekanonická aktivace CDK1/2):** Alternativní aktivátory CDK1 a CDK2 (XRINGO u Xenopus regulující meiotické zrání oocytů; savčí RingoA/Spy1). Aktivita komplexu CDK–Ringo/Speedy nevyžaduje fosforylaci T-smyčky pomocí CAK, vykazuje sníženou citlivost k inhibitorům p21 a p27 a sama inhibuje regulátory buněčného cyklu (p27, Myt1). Degradace Ringo/Speedy je řízena E3 ligázami (Skp2, NEDD4, SCF-βTrCP, Siah-2). U myší je RingoA/Spy1 nezbytný pro meiotickou profázi I (knockout myši jsou životaschopné, ale obě pohlaví jsou sterilní v důsledku selhání přichycení telomer, neopravených DSB zlomů, fúzí telomer a nehomologního párování); v somatické mitóze je postradatelný.

- **Inhibiční fosforylace (Wee1/Myt1) a aktivace (Cdc25):** Kináza Wee1 (jaderná, fosforyluje Tyr15) a Myt1 (membránová na ER/Golgi v cytoplazmě, fosforyluje Thr14 i Tyr15) udržují nakumulovaný komplex Cyklin B–CDK1 v neaktivním stavu. Fosfatáza Cdc25 tyto inhibiční fosfáty odstraňuje. Protože CDK1 přímo inhibuje Wee1 a aktivuje Cdc25, vzniká kladná zpětná vazba zajišťující prudké, přepínačové (bistabilní) a nevratné spuštění mitózy.

## 3-5 a 3-6 Inhibitory CDK (CKI): Cip/Kip vs. INK4

Inhibitory CDK kontrolují aktivitu CDK zejména v G1 fázi a při buněčném stresu. Rozlišujeme dvě hlavní rodiny u savců a specifické inhibitory u kvasinek a bezobratlých:

- **Rodina Cip/Kip (p21Cip1/Waf1, p27Kip1, p57Kip2; Xic1 u Xenopus; Dacapo u Drosophila):** Vážou se na obě podjednotky komplexu cyklin–CDK. N-terminální RXL motiv váže cyklin, zatímco C-terminální část interaguje s menším lalokem CDK, narušuje jeho β-skládaný list a kompetitivně vstupuje do vazebného místa pro ATP. Primárně inhibují G1/S- a S-CDK (CDK2), ale u G1-CDK (Cyklin D–CDK4/6) fungují paradoxně jako molekulární chaperony nezbytné pro sestavení a aktivaci komplexu (mají k sobě nízkou afinitu a Cip/Kip stabilizuje jejich vazbu, aniž by blokoval katalytickou aktivitu).

- **Rodina INK4 (p15INK4b, p16INK4a, p18INK4c, p19INK4d):** Specificky inhibují G1-kinázy CDK4 a CDK6. Vážou se na monomerní CDK4/6 na straně opačné od vazebného místa pro cyklin, způsobují zkroucení obou laloků kinázy, narušení ATP-vazebné kapsy (uvolnění ATP) a brání vazbě cyklinu D.

| **Organismus**      | **Inhibitor (CKI)**                    | **Rodina / příbuznost**    | **Cíle a hlavní funkce**                                       |
|---------------------|----------------------------------------|----------------------------|----------------------------------------------------------------|
| **S. cerevisiae**   | Sic1                                   | homolog Rum1               | Inhibuje S- a M-CDK, potlačuje aktivitu CDK v G1               |
| **S. cerevisiae**   | Far1                                   | bez blízkých příbuzných    | Inhibuje G1/S-CDK (Cln–Cdk1) v odpovědi na párovací feromon    |
| **S. pombe**        | Rum1                                   | homolog Sic1               | Inhibuje S- a M-CDK, potlačuje aktivitu CDK v G1               |
| **D. melanogaster** | Roughex (Rux) / Dacapo (Dap)           | Rux unikátní / Dap Cip/Kip | Rux inhibuje S- a M-CDK v G1; Dap inhibuje G1/S-CDK v G1       |
| **X. laevis**       | Xic1 (Kix1)                            | Cip/Kip                    | Inhibuje G1/S- a S-CDK                                         |
| **H. sapiens**      | p21, p27, p57                          | Cip/Kip                    | Inhibují G1/S- a S-CDK; aktivují (chaperonují) Cyklin D–CDK4/6 |
| **H. sapiens**      | p15INK4b, p16INK4a, p18INK4c, p19INK4d | INK4                       | Specificky inhibují monomerní CDK4 a CDK6                      |

## 3-7 až 3-10 Biochemické přepínače a řízená proteolýza (SCF a APC/C)

Komponenty kontrolního systému jsou zapojeny do biochemických přepínačů s bistabilitou (kladná zpětná vazba, vzájemná inhibice), která zaručuje jednosměrnost a robustnost přechodů. Nevratnost cyklu pak zajišťuje ubikvitin-dependentní proteolýza zprostředkovaná dvěma E3 ubikvitin-ligázami:

- **Komplex SCF:** Tvořen jádrem Cul1 (Cdc53 u kvasinek, cullin), Skp1 a Rbx1/Roc1 (RING doména pro vazbu E2 enzymu) a vyměnitelnou podjednotkou s F-boxem, která rozpoznává výhradně fosforylované substráty. Hlavní F-box proteiny: u S. cerevisiae Cdc4 (WD40 doména: Sic1, Far1, Cdc6) a Grr1 (LRR doména: Cln1, 2); u člověka Fbw7/Cdc4 (WD40: cyklin E), Skp2 (LRR: E2F-1, p27) a β-TrCP1 (WD40: Cdc25A, Wee1, Emi1).

- **Komplex APC/C (anafázi podporující komplex / cyklosom):** Velký komplex z 11–13 podjednotek s jádrem z cullinu Apc2 a RING proteinu Apc11 (a TPR podjednotkami Apc3/Cdc27, Apc6, Apc7, Apc8, Doc doménou Apc10). Substráty nemusí být fosforylovány — rozpoznávají se přes degrony D-box (RXXLXXXXN) nebo KEN-box (KENXXXN). Specifitu určují koaktivátory s WD40 repeticemi: Cdc20 (p55CDC / Fizzy), Cdh1 (Hct1 / Srw1 / FZR) a meiotický Ama1 (Mfr1).

- **Přepínání APC/CCdc20 a APC/CCdh1 (oscilátor CDK1):** V mitóze hyperfosforylace podjednotek Apc1 (uvolnění autoinhibičního AI segmentu) a Apc3 pomocí CDK1 a Plk1 umožní vazbu Cdc20 (inhibovatelnou malou molekulou TAME). APC/CCdc20 degraduje sekurin a po zpoždění i mitotické cykliny, čímž inaktivuje CDK1. Pokles aktivity CDK1 vede k disociaci Cdc20, ale umožní aktivaci defosforylovaného Cdh1. APC/CCdh1 pak udržuje degradaci S- a M-cyklinů po celou G1 fázi, dokud ji v pozdní G1 opět nevypne fosforylace Cdh1 pomocí G1/S-CDK.
