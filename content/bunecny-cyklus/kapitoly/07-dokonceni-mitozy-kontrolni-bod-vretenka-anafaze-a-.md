# Dokončení mitózy — kontrolní bod vřeténka, anafáze a telofáze

Přechod z metafáze do anafáze představuje jeden z nejzásadnějších nevratných kroků buněčného cyklu. Jakmile všechny chromozomy dosáhnou bi-orientace, umlkne kontrolní bod sestavení vřeténka (SAC) a komplex APC/CCdc20 spustí kaskádu proteolýzy a defosforylace vedoucí k separaci chromatid a znovusložení jader.

## 7-0 až 7-4 Kontrolní bod vřeténka (SAC) a aktivace separázy

- **Časování degradace substrátů APC/CCdc20:** V profázi a prometafázi je nejprve degradován inhibitor Emi1 (řízeno M-CDK a Plk1) a bezprostředně po NEBD začíná degradace cyklinu A. Degradace sekurinu a cyklinu B1 je však blokována signálem SAC až do dosažení plné bi-orientace v metafázi.

- **Mechanismus SAC a důkaz s benomylem:** SAC monitoruje dva parametry: (1) fyzický úpon konců MT ke kinetochoru (Mad2 se váže na nepřipojené kinetochory) a (2) napětí na kinetochoru (Aurora B). Jediný nepřipojený kinetochor generuje difuzibilní inhibiční signál, který účinně blokuje APC/CCdc20. U kvasinek ošetřených benomylem (destabilizuje MT) se divoký typ zpozdí v mitóze, ale přežije, zatímco mutant mad2 pokračuje v dělení bez vřeténka a umírá.

| **Savci / Mnohobuněční** | **S. cerevisiae** | **Funkce v kontrolním bodu vřeténka (SAC)**                           |
|--------------------------|-------------------|-----------------------------------------------------------------------|
| **Mad1**                 | Mad1              | Coiled-coil protein, kotví Mad2 na nepřipojeném kinetochoru           |
| **Mad2**                 | Mad2              | Nezávisle váže Mad1 i Cdc20 (konformační přepnutí blokuje APC/C)      |
| **BubR1**                | Mad3              | Váže Cdc20 a Bub3; BubR1 má neaktivní kinázovou doménu (Mad3 ji nemá) |
| **Bub1 / Bub3**          | Bub1 / Bub3       | Bub1 je proteinkináza; Bub3 má WD40 repetice a váže BubR1 a Bub1      |
| **Mps1**                 | Mps1              | Proteinkináza iniciující sestavení SAC komplexu na kinetochorech      |
| **CENP-E**               | —                 | Motorový protein kinezin-7, interaguje s BubR1                        |
| **Zw10 / Rod**           | —                 | Tvoří komplex Zw10–Rod pro nábor Mad1/Mad2 a dyneinu                  |

- **Aktivace separázy a štěpení kohezinu:** Před anafází je proteáza separáza udržována neaktivní vazbou inhibitoru sekurinu (a u obratlovců navíc inhibiční fosforylací pomocí Cdk1–cyklin B1). APC/CCdc20 ubikvitinuje a degraduje sekurin i cyklin B1 → aktivovaná a defosforylovaná separáza štěpí podjednotku Scc1 kohezinového prstence na centromerách. Genetické experimenty (dvojitý mutant securinΔ cdc20Δ či umělé rozštěpení Scc1-TEV u cdc20Δ se stále zastaví v anafázi) dokládají, že sekurin není jediným substrátem APC/C nutným k dokončení mitózy.

## 7-5 až 7-7 Pozdní mitóza (Cdc14, MEN), anafáze A/B a telofáze

- **Fosfatáza Cdc14 a dráha MEN (u pučících kvasinek):** APC/CCdc20 nedegraduje mitotické cykliny dostatečně na to, aby umožnil licencování pre-RC pro další S fázi. V časné anafázi uvolní separáza a Plk1 část fosfatázy Cdc14 z inhibičního komplexu s Net1/Cfi1 v jadérku. Plná aktivace Cdc14 vyžaduje signální dráhu MEN (Mitotic Exit Network) spouštěnou správnou polohou vřeténka v krčku pupenu: malá GTPáza Tem1 (regulována GAP komplexem Bub2–Bfa1 a GEF faktorem Lte1) aktivuje kinázu Cdc15 a komplex Dbf2–Mob1. Plně aktivní Cdc14 defosforyluje Cdh1 (aktivace APC/CCdh1) a stabilizuje inhibitor Sic1, čímž definitivně vypne mitotické CDK.

- **Anafáze A a Anafáze B:** V anafázi A se sesterské chromatidy pohybují k pólům díky zkracování kinetochorových MT (depolymerizace na plus konci + mikrotubulární tok/flux). V anafázi B se od sebe vzdalují samotné póly vřeténka prodlužováním interpolárních MT (klouzání pomocí kinezinu-5) a tahem astrálních MT ke kortexu.

- **Telofáze a znovusložení jaderného obalu:** Defosforylace substrátů CDK vede k rozpadu vřeténka a dekondenzaci chromatinu. Membránové tubuly ER se v pozdní anafázi přichytí na chromatin; stažením membránu ohýbajících proteinů (retikulonů) se přestaví na ploché membránové pláty ukotvené INM proteiny. Pomocí NUP107–160, ELYS a Ran-GTP se tvoří prepóry, jaderný obal se uzavře, dokončí se sestavení NPC a aktivní import laminů obnoví jadernou laminu.
