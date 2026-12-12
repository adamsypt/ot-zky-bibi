# Stručný popis a použití (příklady) elektromigračních metod

**Elektromigrační metody** představují skupinu separačních technik založených na odlišné pohyblivosti (migraci) nabitých částic a biomolekul (nukleových kyselin, proteinů) v elektrickém poli. Rychlost migrace závisí na velikosti, tvaru, elektrickém náboji molekuly a na vlastnostech prostředí (matrice gelu, pH a složení pufru).

**1. Elektroforéza na agarosovém gelu**

Agarosa tvoří porézní síť vhodnou zejména pro separaci středně velkých až velkých molekul nukleových kyselin (DNA a RNA).

- Principiální podstata: Nukleové kyseliny mají díky fosfátové kostře konstantní záporný náboj na jednotku délky, takže migrují k anodě (+) striktně podle své velikosti (délky řetězce v bp/kb).

- Příklady použití:

  - Separace plasmidové a genomické DNA: Kontrola čistoty, velikosti a integrity izolované DNA nebo ověření výsledků restrikčního štěpení. Pro vizualizaci se využívají interkalační fluorescenční barviva, jako je ethidium bromid (EtBr) nebo Hoechst/DAPI.

  - Southern blotting: Elektroforetická separace genomické DNA štěpené restrikčními endonukleázami na agarosovém gelu, po níž následuje transfer (blotting) na nylonovou či nitrocelulózovou membránu a hybridizace se specifickou značenou DNA sondou.

  - Northern blotting: Separace celkové RNA nebo mRNA v denaturujících podmínkách (např. na agarosovém gelu s formaldehydem k zamezení tvorby sekundárních struktur) a následný transfer na membránu pro sledování hladiny transkripce konkrétních genů.

**2. Elektroforéza na polyakrylamidovém gelu (PAGE / SDS-PAGE)**

Polyakrylamidový gel má výrazně menší a lépe definovatelné póry než agarosa, což umožňuje dosáhnout vysokého rozlišení při separaci proteinů a kratších úseků nukleových kyselin.

**A) SDS-PAGE (Aniontový tenzid SDS + denaturace):**

- Principiální podstata: Proteiny jsou denaturovány záhřevem a přídavkem SDS (*sodium dodecyl sulfate*). SDS obalí proteinové řetězce, udělí jim uniformní záporný náboj a překryje jejich nativní náboj i sekundární/terciární strukturu. Separace pak probíhá výhradně na základě molekulové hmotnosti (kDa).

- Příklad použití – Western blotting (WB): Po separaci proteinů pomocí SDS-PAGE se proteiny elektroforeticky přenesou na membránu (PVDF nebo nitrocelulózu), kde probíhá imunodetekce cílového proteinu pomocí specifických primárních a sekundárních protilátek.

**B) Nativní PAGE (bez denaturace):**

- Principiální podstata: Proteiny si zachovávají svou nativní konformaci, náboj a nekinetické interakce s jinými molekulami.

- Příklad použití – EMSA (*Electrophoretic Mobility Shift Assay*): Metoda určená k detekci a studiu interakcí mezi proteiny a DNA (např. vazba transkripčního faktoru na promotorovou sekvenci). Komplex protein-DNA má větší molekulovou hmotnost a jiný náboj než volná DNA, a proto migruje gelem pomaleji (dochází k tzv. *gelovému posunu / shiftu*).

**C) Denaturující PAGE pro RNA:**

- Příklad použití – RPA (*Ribonuclease Protection Assay*): Po hybridizaci značené RNA sondy s cílovou RNA a odštěpení nehybridizovaných jednovláknových úseků ribonukleázou se chráněné duplexní fragmenty separují na polyakrylamidovém gelu za denaturujících podmínek a gel se suší pod vakuem pro detekci.

**3. Dvourozměrná elektroforéza (2D elektroforéza)**

- Principiální podstata: Kombinuje dvě nezávislé fyzikálně-chemické vlastnosti proteinů ve dvou po sobě jdoucích krocích:

  1.  1\. rozměr (Isoelektrická fokusace – IEF): Proteiny se separují v pH gradientu podle svého isoelektrického bodu (pI) – migrují do místa, kde je jejich čistý náboj nulový.

  2.  2\. rozměr (SDS-PAGE): Striktní separace podle molekulové hmotnosti (kDa) ve směru kolmém na první rozměr.

- Příklad použití: Proteomické analýzy a funkční genomika – srovnání kompletního proteomu buněk za různých podmínek (např. zdravá vs. nádorová tkáň, kontrola vs. buňky ovlivněné léčivem). Získané proteomické „mapy“ (spoty) se následně vyřezávají a identifikují pomocí hmotnostní spektrometrie (např. MALDI-TOF MS).

### 💬 Diskuse a přesahy pro vědeckou debatu u kolokvia

- Volba matrice: Při debatě je dobré zdůraznit, proč volíme agarosu (velké póry, DNA/RNA v řádu stovek bp až kb) vs. polyakrylamid (jemná síť, rozlišení rozdílu jediné báze/kyseliny, proteiny a oligonukleotidy).

- Nativní vs. denaturující podmínky: Uvedení příkladu EMSA ukazuje pochopení toho, že ne vždy chceme molekuly denaturovat; zachování nativního stavu nám umožňuje studovat nekovalentní protein-DNA či protein-protein komplexy.

- Automatizace: Klasická gelová elektroforéza tvoří základ moderní kapilární elektroforézy, která přinesla automatizaci Sangerova sekvenování DNA (využití fluorescenčně značených ddNTP terminátorů a kapilárního gelu s laserovou detekcí v reálném čase).
