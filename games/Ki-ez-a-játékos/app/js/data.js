/*
 * VARGAS Football Lab — "Ki ez a játékos?" adatfájl
 * ---------------------------------------------------
 * Adatvezérelt: új kategória = új objektum a `categories` tömbben,
 * új játékos = új objektum a kategória `players` tömbjében. Kód nem módosul.
 *
 * Játékos séma:
 *   name        – a helyes válasz (egyedi a kategórián belül)
 *   clues       – pontosan 4 állítás, FELFEDÉSI sorrendben:
 *                 [0] = legnehezebb/legrejtélyesebb  ...  [3] = legárulkodóbb
 *   difficulty  – 1–3 (későbbi szűréshez)
 *   funFact     – helyes válasz után megjelenő érdekesség
 *   distractors – null = automatikus elterelők a kategóriából;
 *                 vagy ["Név","Név","Név"] kézi, "csapda" elterelők
 */
window.GAME_DATA = {
  version: 1,
  categories: [
    {
      id: "hungarian",
      name: "Magyar játékosok",
      emoji: "🇭🇺",
      players: [
        {
          name: "Szoboszlai Dominik",
          clues: [
            "Pontrúgásaim és szabadrúgásgóljaim rendszeresen mennek virálissá.",
            "Korábban az RB Salzburg és az RB Leipzig játékosa voltam.",
            "Én vagyok a magyar válogatott csapatkapitánya.",
            "A Liverpoolban játszom, magyar középpályásként."
          ],
          difficulty: 2,
          funFact: "2023-ban a Liverpool 70 millió euró környékén igazolta le — rekordösszeg magyar játékosért.",
          distractors: null
        },
        {
          name: "Dzsudzsák Balázs",
          clues: [
            "Egy ideig én voltam a legdrágább magyar igazolás.",
            "Megfordultam a holland PSV-ben, majd Oroszországban és az Egyesült Arab Emírségekben is.",
            "Hosszú éveken át én voltam a válogatott csapatkapitánya.",
            "Debreceni szélső vagyok, gyönyörű szabadrúgásgólokkal."
          ],
          difficulty: 2,
          funFact: "A 2016-os Eb-n két bombagólt is lőtt Portugália ellen egy emlékezetes 3–3-as meccsen.",
          distractors: null
        },
        {
          name: "Gulácsi Péter",
          clues: [
            "Pályafutásom elején a Liverpool fiatalja voltam, de ott nem mutatkozhattam be.",
            "Évek óta a Bundesligában védek stabil teljesítménnyel.",
            "Az RB Leipzig számос szezonon át első számú kapusa voltam.",
            "A magyar válogatott rutinos kapusa vagyok."
          ],
          difficulty: 2,
          funFact: "Súlyos keresztszalag-szakadásból tért vissza, és újra a válogatott egyik vezére lett.",
          distractors: null
        },
        {
          name: "Sallai Roland",
          clues: [
            "Pályafutásomat külföldön, Olaszországban kezdtem felnőttként.",
            "Sokáig a Freiburg meghatározó támadója voltam a Bundesligában.",
            "Édesapám szintén válogatott labdarúgó volt.",
            "Szélsőként és támadóként is bevethető magyar válogatott vagyok."
          ],
          difficulty: 3,
          funFact: "Édesapja, Sallai Sándor szintén magyar válogatott védő volt.",
          distractors: null
        },
        {
          name: "Willi Orbán",
          clues: [
            "Németországban születtem, és ott nevelkedtem futballistává.",
            "Klubszinten Szoboszlai csapattársa voltam az RB Leipzigben.",
            "2018-ban döntöttem úgy, hogy a magyar válogatottat választom.",
            "Belső védő és a nemzeti csapat egyik vezére vagyok."
          ],
          difficulty: 3,
          funFact: "Felmenői révén lett jogosult a magyar válogatottságra, és gyorsan kulcsemberré vált.",
          distractors: null
        },
        {
          name: "Varga Barnabás",
          clues: [
            "Viszonylag későn, nem klasszikus tehetségként futottam be.",
            "A 2024-es Eb-n ijesztő fejsérülést szenvedtem Skócia ellen.",
            "A Ferencváros center-csatára vagyok.",
            "Magas, fejjátékban kiváló válogatott középcsatár vagyok."
          ],
          difficulty: 3,
          funFact: "A 2024-es Eb-meccsén elszenvedett ütközés után az egész stadion együtt aggódott érte.",
          distractors: null
        },
        {
          name: "Nagy Ádám",
          clues: [
            "Légiósként Olaszországban és Spanyolországban is megfordultam.",
            "A Bologna kötelékéből robbantam be a nemzetközi futballba.",
            "Mélyen hátrébb húzódó, irányító típusú középpályás vagyok.",
            "A magyar válogatott rutinos hatos posztos játékosa vagyok."
          ],
          difficulty: 3,
          funFact: "Higgadt játékátadásairól és labdabiztos játékáról ismert hatos.",
          distractors: null
        },
        {
          name: "Schäfer András",
          clues: [
            "Pályafutásom során Szlovákiában is játszottam egy ideig.",
            "A német Union Berlin középpályása lettem.",
            "Sokat dolgozó, mindkét kapu előtt veszélyes box-to-box játékos vagyok.",
            "A 2024-es Eb-n góllal is segítettem a magyar válogatottat."
          ],
          difficulty: 3,
          funFact: "A 2024-es Eb-n Skócia ellen szerzett góljával tartotta életben a továbbjutási reményeket.",
          distractors: null
        },
        {
          name: "Kerkez Milos",
          clues: [
            "Fiatalon a Milán akadémiáján is megfordultam.",
            "Az AZ Alkmaarból igazoltam az angol élvonalba.",
            "Robbanékony, sokat támadó balhátvéd vagyok.",
            "A Bournemouth, majd a Liverpool magyar védője lettem."
          ],
          difficulty: 3,
          funFact: "A magyar válogatott egyik legfiatalabb, legdinamikusabb szélső védője.",
          distractors: null
        },
        {
          name: "Bolla Bendegúz",
          clues: [
            "Klubszinten Svájcban is kölcsönben szerepeltem.",
            "A Wolverhampton kötelékéből indultam neki a légióséletnek.",
            "Gyors, jó állóképességű szárnyvédő vagyok.",
            "A magyar válogatott jobb oldalán futballozó védő vagyok."
          ],
          difficulty: 3,
          funFact: "Szélsővédőként a teljes oldalsávot képes végigfutni egy meccsen.",
          distractors: null
        },
        {
          name: "Ádám Martin",
          clues: [
            "Karrierem egy szakaszában Dél-Koreában futballoztam.",
            "Termetes, magas középcsatárként vagyok ismert.",
            "Sokáig nem voltam a válogatott tagja, majd góljaimmal kiküzdöttem a helyem.",
            "Klasszikus, fejjátékban erős magyar center vagyok."
          ],
          difficulty: 3,
          funFact: "Dél-Koreában a góljaival és a magasságával vált közönségkedvenccé.",
          distractors: null
        },
        {
          name: "Gera Zoltán",
          clues: [
            "Az angol élvonalban a West Bromwich és a Fulham színeiben is játszottam.",
            "Egy Európa-liga-döntőig meneteltem klubommal.",
            "Az év magyar labdarúgója címet többször elnyertem.",
            "Technikás támadó középpályás, a 2000-es évek egyik magyar sztárja vagyok."
          ],
          difficulty: 2,
          funFact: "A Fulhammal 2010-ben Európa-liga-döntőt játszott, és parádés gólokat lőtt az úton.",
          distractors: null
        },
        {
          name: "Király Gábor",
          clues: [
            "Rekordszámú meccsen viseltem a címeres mezt.",
            "A 2016-os Eb legidősebb mezőnyben szereplő játékosa voltam.",
            "Védőfelszerelésem ikonikus darabja egy szürke melegítőnadrág volt.",
            "Magyar kapuslegenda vagyok, aki a Hertha BSC-ben is védett."
          ],
          difficulty: 1,
          funFact: "A híres szürke melegítőnadrágja a magyar futball egyik legismertebb védjegye lett.",
          distractors: null
        },
        {
          name: "Lang Ádám",
          clues: [
            "Ciprustól Görögországig több külföldi bajnokságot megjártam.",
            "Klubszinten a francia Dijonban is szerepeltem.",
            "Rutinos, jó fejjátékú belső védő vagyok.",
            "A magyar válogatott védelmének sokszoros tagja vagyok."
          ],
          difficulty: 3,
          funFact: "Pályafutása során feltűnően sok különböző ország bajnokságában megfordult.",
          distractors: null
        },
        {
          name: "Szalai Ádám",
          clues: [
            "A Bundesligában a Mainz, a Hoffenheim és a Schalke csatára is voltam.",
            "Sokáig én voltam a válogatott vezérkecsatára és csapatkapitánya.",
            "Becenevem összefonódott a válogatott egy korszakával.",
            "Magas, csapatjátékban kiváló magyar középcsatár vagyok, ma már visszavonultan."
          ],
          difficulty: 2,
          funFact: "Visszavonulása után a válogatott stábjában maradt, hogy tapasztalatát átadja.",
          distractors: null
        },
        {
          name: "Stieber Zoltán",
          clues: [
            "Az amerikai MLS-ben is futballoztam pályafutásom során.",
            "Németországban nevelkedtem futballistává.",
            "Gyors, cselezős szélső vagyok.",
            "Emlékezetes gólt szereztem a magyar válogatottban a 2016-os Eb-n."
          ],
          difficulty: 3,
          funFact: "A 2016-os Eb-n Portugália ellen egy ügyes átemeléssel volt eredményes.",
          distractors: null
        }
      ]
    },

    {
      id: "current-stars",
      name: "Jelenlegi sztárok",
      emoji: "⭐",
      players: [
        {
          name: "Lionel Messi",
          clues: [
            "Pályafutásom egy szakaszában a francia és az amerikai bajnokságot is megjártam.",
            "Rekordszámú aranylabdát nyertem a karrierem során.",
            "A Barcelona legnagyobb legendája vagyok.",
            "Argentinként 2022-ben világbajnok lettem."
          ],
          difficulty: 1,
          funFact: "Nyolc aranylabdájával minden idők legtöbbször díjazott labdarúgója.",
          distractors: ["Cristiano Ronaldo", "Sergio Agüero", "Ángel Di María"]
        },
        {
          name: "Cristiano Ronaldo",
          clues: [
            "Pályafutásom során Angliában, Spanyolországban, Olaszországban és Szaúd-Arábiában is játszottam.",
            "Öt aranylabdát nyertem a karrierem során.",
            "A válogatott történetének rekordgóllövője vagyok.",
            "Portugál csatár vagyok, a Real Madrid BL-legendája."
          ],
          difficulty: 1,
          funFact: "A férfi válogatott-szintű gólrekord tartója, és máig elképesztő fizikai formában van.",
          distractors: ["Lionel Messi", "Karim Benzema", "Gareth Bale"]
        },
        {
          name: "Kylian Mbappé",
          clues: [
            "Tinédzserként a Monacóból robbantam be a nemzetközi futballba.",
            "A 2018-as vb-döntőben góllal is betaláltam, fiatalon.",
            "Sokáig a PSG sztárja voltam, majd a Real Madridba igazoltam.",
            "Robbanékony francia csatár vagyok, hihetetlen gyorsasággal."
          ],
          difficulty: 1,
          funFact: "A 2022-es vb-döntőben mesterhármast szerzett — ez döntőben rendkívül ritka.",
          distractors: null
        },
        {
          name: "Erling Haaland",
          clues: [
            "Apám szintén profi labdarúgó volt, megfordult az angol élvonalban.",
            "Salzburgban és Dortmundban robbantam be elképesztő gólaránnyal.",
            "Norvég csatárként a gólvágó-rekordokat döntögetem.",
            "A Manchester City center-csatára vagyok."
          ],
          difficulty: 1,
          funFact: "Első Premier League-szezonjában rekordot döntött a szerzett gólok számával.",
          distractors: null
        },
        {
          name: "Vinícius Júnior",
          clues: [
            "Tinédzserként milliós összegért igazoltak a brazil Flamengóból.",
            "Bal szélen vagyok igazán veszélyes, cselsorozataimmal.",
            "BL-döntőben szereztem győztes gólt a klubomnak.",
            "Brazil szélső vagyok a Real Madridban."
          ],
          difficulty: 2,
          funFact: "A 2022-es BL-döntőben az ő gólja döntötte el a trófea sorsát a Liverpool ellen.",
          distractors: null
        },
        {
          name: "Jude Bellingham",
          clues: [
            "Klubom visszavonultatta a mezszámomat, amikor még tinédzserként eligazoltam.",
            "A Borussia Dortmundból igazoltam a spanyol élvonalba.",
            "Első Real Madrid-szezonomban azonnal gólzáport produkáltam.",
            "Angol középpályás vagyok, a Real Madridban."
          ],
          difficulty: 2,
          funFact: "A Birmingham City tiszteletből visszavonultatta a 22-es mezszámát a távozása után.",
          distractors: null
        },
        {
          name: "Mohamed Salah",
          clues: [
            "Pályafutásom egy korai szakasza a Chelsea-nél kevés játéklehetőséget hozott.",
            "Olaszországban, a Romában szárnyaltam, mielőtt a csúcsra értem.",
            "Hazám egyik legnagyobb sportikonja vagyok.",
            "Egyiptomi szélső-csatár vagyok a Liverpoolban."
          ],
          difficulty: 1,
          funFact: "A Liverpoolnál Premier League gólrekordot is beállított egy szezonban.",
          distractors: null
        },
        {
          name: "Kevin De Bruyne",
          clues: [
            "Fiatalon a Chelsea engedett el, mielőtt világklasszis lettem.",
            "A Wolfsburgban robbantam be igazán a Bundesligában.",
            "Gólpasszaim számával rendszeresen vezetem a statisztikákat.",
            "Belga középpályás zseni vagyok a Manchester Cityben."
          ],
          difficulty: 2,
          funFact: "Egy szezonban beállította a Premier League gólpassz-rekordját.",
          distractors: null
        },
        {
          name: "Harry Kane",
          clues: [
            "Sokáig egyetlen klub hűséges csatára voltam, trófea nélkül.",
            "Hazám válogatottjának rekordgóllövője lettem.",
            "A Tottenhamtől a Bayern Münchenbe igazoltam.",
            "Angol középcsatár vagyok, klasszikus kilences."
          ],
          difficulty: 2,
          funFact: "Az angol válogatott történetének legeredményesebb gólszerzője.",
          distractors: null
        },
        {
          name: "Robert Lewandowski",
          clues: [
            "Egy emlékezetes meccsen öt gólt szereztem kilenc perc alatt.",
            "A Dortmundból a Bayern Münchenbe igazoltam, ahol legendává váltam.",
            "Hazám válogatottjának kapitánya és rekordere vagyok.",
            "Lengyel középcsatár vagyok, ma már a Barcelonában."
          ],
          difficulty: 1,
          funFact: "2015-ben csereként beállva 9 perc alatt szerzett 5 gólt a Wolfsburg ellen.",
          distractors: null
        },
        {
          name: "Lamine Yamal",
          clues: [
            "Rekorder fiatalként mutatkoztam be a felnőtt válogatottban.",
            "A klubom akadémiájáról, a La Masiából kerültem a felnőttek közé.",
            "A 2024-es Eb egyik felfedezettje voltam tinédzserként.",
            "Spanyol szélső csodagyerek vagyok a Barcelonában."
          ],
          difficulty: 2,
          funFact: "A 2024-es Eb-n minden idők egyik legfiatalabb gólszerzője lett.",
          distractors: null
        },
        {
          name: "Bukayo Saka",
          clues: [
            "A 2020-as Eb-döntőben tizenegyesem nem talált be.",
            "Klubom saját nevelésű tehetségeként robbantam be.",
            "Jobb szélen vagyok igazán veszélyes.",
            "Angol szélső vagyok az Arsenalban."
          ],
          difficulty: 2,
          funFact: "A kihagyott Eb-döntős tizenegyese után hatalmas közösségi támogatást kapott.",
          distractors: null
        },
        {
          name: "Rodri",
          clues: [
            "Az Atlético Madridból igazoltam Angliába.",
            "Védekező középpályásként ritkán hibázok a passzaimmal.",
            "2024-ben elnyertem az aranylabdát.",
            "Spanyol hatos vagyok a Manchester Cityben."
          ],
          difficulty: 2,
          funFact: "2024-ben megnyerte az aranylabdát, ami védekező középpályásként ritkaság.",
          distractors: null
        },
        {
          name: "Phil Foden",
          clues: [
            "Klubom saját nevelésű tehetségeként, a városomban nőttem fel.",
            "Sokoldalú támadó vagyok, több poszton is bevethető.",
            "A 2023/24-es szezon angol bajnokságának legjobb játékosa lettem.",
            "Angol középpályás vagyok a Manchester Cityben."
          ],
          difficulty: 3,
          funFact: "Pep Guardiola egyik legtöbbet dicsért, saját nevelésű tehetsége.",
          distractors: null
        },
        {
          name: "Florian Wirtz",
          clues: [
            "Súlyos térdsérülésből tértem vissza a csúcsra fiatalon.",
            "A Bayer Leverkusen veretlen bajnoki címében kulcsszerepem volt.",
            "Kreatív, gólpasszokban erős támadó középpályás vagyok.",
            "Német tehetség vagyok, aki a Liverpoolba igazolt."
          ],
          difficulty: 3,
          funFact: "A Leverkusen 2024-es történelmi, veretlen bajnoki menetelésének motorja volt.",
          distractors: null
        },
        {
          name: "Pedri",
          clues: [
            "A Las Palmasból kerültem a klubom akadémiájára kamaszként.",
            "Higgadt játékommal a középpálya csendes irányítója vagyok.",
            "Több sérülés is hátráltatott a karrierem elején.",
            "Spanyol középpályás tehetség vagyok a Barcelonában."
          ],
          difficulty: 3,
          funFact: "Fiatalon elnyerte a Golden Boy díjat Európa legjobb tehetségeként.",
          distractors: null
        }
      ]
    },

    {
      id: "legends",
      name: "Régi legendák",
      emoji: "🏆",
      players: [
        {
          name: "Diego Maradona",
          clues: [
            "Egyetlen meccsen lőttem a futball talán legszebb és leghírhedtebb gólját is.",
            "Olaszországban a Napolit emeltem a csúcsra.",
            "Argentin tízes vagyok, egy egész nemzet ikonja.",
            "1986-ban szinte egyedül vezettem hazámat világbajnoki címhez."
          ],
          difficulty: 1,
          funFact: "Az 1986-os vb-n Anglia ellen lőtte a „Kéz Istene\" gólt és az „évszázad gólját\" is.",
          distractors: null
        },
        {
          name: "Pelé",
          clues: [
            "Pályafutásom végén az amerikai New York Cosmosban is játszottam.",
            "Egyetlen klubom legendája voltam hazámban, a Santosban.",
            "Háromszor lettem világbajnok a karrierem során.",
            "Brazil csatár vagyok, sokak szerint minden idők legjobbja."
          ],
          difficulty: 1,
          funFact: "Az egyetlen játékos, aki háromszor nyert világbajnokságot (1958, 1962, 1970).",
          distractors: null
        },
        {
          name: "Johan Cruyff",
          clues: [
            "Nevemet egy ikonikus cselről nevezték el.",
            "Az Ajaxból tettem világhírűvé a totális futball filozófiáját.",
            "Később edzőként a Barcelonát forradalmasítottam.",
            "Holland tízes legenda vagyok, háromszoros aranylabdás."
          ],
          difficulty: 2,
          funFact: "A „Cruyff-csel\" a futball egyik legtöbbet utánzott megmozdulása lett.",
          distractors: null
        },
        {
          name: "Franz Beckenbauer",
          clues: [
            "Becenevem „A Császár\" volt.",
            "Játékosként és edzőként is megnyertem a világbajnokságot.",
            "A modern, támadásba kapcsolódó hátsöprögető (libero) posztot tettem népszerűvé.",
            "Német védőlegenda vagyok, a Bayern München ikonja."
          ],
          difficulty: 2,
          funFact: "Azon kevesek egyike, aki játékosként (1974) és kapitányként/edzőként (1990) is vb-t nyert.",
          distractors: null
        },
        {
          name: "Zinédine Zidane",
          clues: [
            "Utolsó válogatott meccsemet egy hírhedt fejessel zártam.",
            "A Juventustól rekordösszegért igazoltam a Real Madridba.",
            "A 2002-es BL-döntőben gyönyörű volley-góllal döntöttem.",
            "Francia tízes vagyok, 1998-ban világbajnok, később sikeredző."
          ],
          difficulty: 1,
          funFact: "A 2006-os vb-döntőben Materazzira mért fejese a sportág egyik leghíresebb pillanata.",
          distractors: null
        },
        {
          name: "Ronaldinho",
          clues: [
            "Mosolyom és örömfocim védjeggyé vált.",
            "A PSG-től igazoltam a Barcelonába, ahol újjáépítettem a klubot.",
            "Még a riválisok szurkolói is megtapsoltak egy gólomat a Bernabéuban.",
            "Brazil varázsló vagyok, 2002-ben világbajnok."
          ],
          difficulty: 2,
          funFact: "2005-ben a Real Madrid szurkolói állva tapsolták meg a Bernabéuban szerzett góljait.",
          distractors: null
        },
        {
          name: "Ronaldo Nazário",
          clues: [
            "Súlyos térdsérülések sora ellenére tértem vissza a csúcsra.",
            "Játszottam a Barcelonában, az Interben és a Real Madridban is.",
            "A 2002-es vb gólkirálya voltam jellegzetes frizurámmal.",
            "Brazil center vagyok, becenevem „A Jelenség\"."
          ],
          difficulty: 2,
          funFact: "A 2002-es vb-döntőben két gólt lőtt Németországnak — bosszú a 98-as döntőért.",
          distractors: ["Cristiano Ronaldo", "Romário", "Adriano"]
        },
        {
          name: "Paolo Maldini",
          clues: [
            "Egyetlen klub hűséges játékosa voltam negyed évszázadon át.",
            "Apám is ugyanannak a klubnak volt a legendája és csapatkapitánya.",
            "Bal- és belső védőként is a védekezés mestere voltam.",
            "Olasz védőlegenda vagyok, a Milan örök ikonja."
          ],
          difficulty: 2,
          funFact: "Több mint 900 tétmeccset játszott egyetlen klubban, a Milanban.",
          distractors: null
        },
        {
          name: "Andrés Iniesta",
          clues: [
            "A klubom akadémiáján, a La Masiában nevelkedtem.",
            "Egy emlékezetes BL-elődöntőben a hajrában szereztem gólt a Chelsea ellen.",
            "2010-ben én lőttem a vb-döntő győztes gólját.",
            "Spanyol középpályás zseni vagyok a Barcelonából."
          ],
          difficulty: 2,
          funFact: "A 2010-es vb-döntőben az ő hosszabbításbeli gólja hozta Spanyolországnak a címet.",
          distractors: null
        },
        {
          name: "Steven Gerrard",
          clues: [
            "Egy legendás BL-döntőben a félidei 0–3-ból fordítottam a csapatommal.",
            "Egyetlen nagy klub hűséges kapitánya voltam.",
            "Bombagóljaim és vezéri játékom tett ikonná.",
            "Angol középpályás legenda vagyok a Liverpoolból."
          ],
          difficulty: 2,
          funFact: "A 2005-ös isztambuli BL-döntőben az ő gólja indította el a Liverpool csodás fordítását.",
          distractors: null
        },
        {
          name: "Thierry Henry",
          clues: [
            "Pályafutásom elején szélsőként kezdtem, mielőtt klasszis csatár lettem.",
            "A Juventusból igazoltam Angliába, ahol kivirágoztam.",
            "Az Arsenal „Legyőzhetetlenek\" bajnokcsapatának vezére voltam.",
            "Francia csatár vagyok, 1998-ban világbajnok."
          ],
          difficulty: 2,
          funFact: "Az Arsenal mindenkori legtöbb gólját szerző játékosa, klubikon.",
          distractors: null
        },
        {
          name: "Kaká",
          clues: [
            "Az utolsó „klasszikus\" tízes egyikeként emlegetnek.",
            "A brazil São Paulóból igazoltam Olaszországba.",
            "2007-ben elnyertem az aranylabdát a Milanban.",
            "Brazil támadó középpályás vagyok, 2002-ben világbajnok."
          ],
          difficulty: 3,
          funFact: "2007-ben az utolsó nem Messi vagy Ronaldo aranylabdás volt egy évtizeden át.",
          distractors: null
        },
        {
          name: "Xavi Hernández",
          clues: [
            "A La Masia neveltjeként a passzjáték mesterévé váltam.",
            "Rövid passzaim, a „tiki-taka\" motorja voltam.",
            "Később vezetőedzőként tértem vissza a klubomhoz.",
            "Spanyol középpályás legenda vagyok a Barcelonából."
          ],
          difficulty: 3,
          funFact: "A spanyol válogatott és a Barcelona uralkodó korszakának karmestere volt.",
          distractors: ["Andrés Iniesta", "Sergio Busquets", "Cesc Fàbregas"]
        },
        {
          name: "Francesco Totti",
          clues: [
            "Egyetlen klub hűséges szerelmese voltam egész pályafutásom alatt.",
            "Szülővárosom csapatának örökös kapitánya és ikonja lettem.",
            "Klasszikus tízesként, később hamis kilencesként is briliroztam.",
            "Olasz legenda vagyok, a Roma örök szimbóluma."
          ],
          difficulty: 3,
          funFact: "Egész, több mint 25 éves pályafutását egyetlen klubnál, a Romában töltötte.",
          distractors: null
        },
        {
          name: "George Best",
          clues: [
            "Tehetségem mellett a bohém életmódomról is híres voltam.",
            "Az 1960-as évek egyik első igazi futball-popsztárja lettem.",
            "Észak-ír szélsőként varázsoltam a pályán.",
            "A Manchester United legendája vagyok, aranylabdás."
          ],
          difficulty: 3,
          funFact: "„Az ötödik Beatle\"-ként is emlegették a sztárstátusza miatt.",
          distractors: null
        },
        {
          name: "Roberto Baggio",
          clues: [
            "Jellegzetes copfomról ismertek meg világszerte.",
            "Az 1994-es vb-döntőben az én tizenegyesem szállt fölé.",
            "Klasszikus olasz tízes, „Az isteni copf\" voltam.",
            "Olasz támadó legenda vagyok, 1993-ban aranylabdás."
          ],
          difficulty: 3,
          funFact: "Az 1994-es vb-döntő tizenegyespárbajában fölé lőtt labdája örökre beégett a futballtörténelembe.",
          distractors: null
        }
      ]
    },

    {
      id: "goalkeepers",
      name: "Kapusok",
      emoji: "🧤",
      players: [
        {
          name: "Gianluigi Buffon",
          clues: [
            "Pályafutásom több mint negyed évszázadot ölelt fel.",
            "Egy kiesés után is hűséges maradtam a klubomhoz a másodosztályban.",
            "2006-ban világbajnok lettem hazámmal.",
            "Olasz kapuslegenda vagyok, a Juventus ikonja."
          ],
          difficulty: 1,
          funFact: "Negyvenes évei elejéig védett profi szinten — rendkívüli hosszú karrier.",
          distractors: null
        },
        {
          name: "Manuel Neuer",
          clues: [
            "Játékstílusommal forradalmasítottam a kapusposztot.",
            "Sokszor a térfél közepén is besöprögettem a védelem mögött.",
            "2014-ben világbajnok lettem, és elnyertem a torna legjobb kapusának járó díjat.",
            "Német kapus vagyok, a Bayern München és a „söprögető kapus\" megtestesítője."
          ],
          difficulty: 1,
          funFact: "Az ő „sweeper-keeper\" stílusa új korszakot nyitott a kapusjátékban.",
          distractors: null
        },
        {
          name: "Iker Casillas",
          clues: [
            "Becenevem „A Szent\" volt a bravúrjaim miatt.",
            "A klubom saját nevelésű kapusaként lettem legenda.",
            "Csapatkapitányként emeltem magasba a vb- és Eb-trófeát.",
            "Spanyol kapuslegenda vagyok, a Real Madrid ikonja."
          ],
          difficulty: 2,
          funFact: "A 2010-es vb-döntőben lábbal hárított bravúrja kulcsfontosságú volt a spanyol címhez.",
          distractors: null
        },
        {
          name: "Oliver Kahn",
          clues: [
            "Agresszív, parancsoló stílusom miatt „A Címer\" és „A Gép\" is voltam.",
            "2002-ben én lettem az első kapus, aki elnyerte a vb aranylabdáját.",
            "Klubom legendás kapitánya és vezére voltam.",
            "Német kapuslegenda vagyok, a Bayern München ikonja."
          ],
          difficulty: 2,
          funFact: "2002-ben az egyetlen kapus, aki a vb legjobb játékosának járó Aranylabdát nyerte.",
          distractors: null
        },
        {
          name: "Petr Cech",
          clues: [
            "Egy súlyos fejsérülés után védősisakban védtem a karrierem hátralévő részében.",
            "A Chelsea-vel és az Arsenallal is játszottam Londonban.",
            "Rengeteg Premier League-meccsen őriztem kapumat tisztán.",
            "Cseh kapuslegenda vagyok a védősisakomról ismerve."
          ],
          difficulty: 2,
          funFact: "A Premier League egyik legtöbb „clean sheet\"-jét gyűjtő kapusa.",
          distractors: null
        },
        {
          name: "Edwin van der Sar",
          clues: [
            "Pályafutásom során Olaszországban és Angliában is védtem.",
            "Az Ajaxszal és a Manchester Uniteddel is nyertem BL-t.",
            "Egy BL-döntő tizenegyespárbajában én védtem a győztes büntetőt.",
            "Holland kapuslegenda vagyok, magas termetemről ismerve."
          ],
          difficulty: 3,
          funFact: "A 2008-as BL-döntőben az ő védése hozta a Manchester Unitednek a trófeát.",
          distractors: null
        },
        {
          name: "Lev Jasin",
          clues: [
            "Egész fekete szerelésem miatt kaptam emlékezetes becenevem.",
            "Az egyetlen kapus vagyok, aki valaha elnyerte az aranylabdát.",
            "Becenevem „A Fekete Pók\" volt.",
            "Szovjet kapuslegenda vagyok, akiről a vb legjobb kapusának járó díjat elnevezték."
          ],
          difficulty: 2,
          funFact: "Az egyetlen kapus a történelemben, aki aranylabdát nyert (1963).",
          distractors: null
        },
        {
          name: "Dino Zoff",
          clues: [
            "Idős koromban is a legmagasabb szinten védtem.",
            "1982-ben csapatkapitányként emeltem magasba a vb-trófeát.",
            "A legidősebb világbajnok játékos voltam a győzelmem idején.",
            "Olasz kapuslegenda vagyok, a Juventus ikonja."
          ],
          difficulty: 3,
          funFact: "40 évesen lett világbajnok 1982-ben — a torna legidősebb győztes játékosa.",
          distractors: null
        },
        {
          name: "Gordon Banks",
          clues: [
            "Egy bravúromat sokan minden idők legjobb védésének tartják.",
            "Egy fejest tornáztam ki Pelétől az 1970-es vb-n.",
            "1966-ban világbajnok lettem hazámmal.",
            "Angol kapuslegenda vagyok a 60-as évekből."
          ],
          difficulty: 3,
          funFact: "Pelé fejesét hárító 1970-es bravúrját „az évszázad védéseként\" emlegetik.",
          distractors: null
        },
        {
          name: "Alisson Becker",
          clues: [
            "A brazil Internacionalból igazoltam Európába.",
            "Olaszországban, a Romában lettem világklasszis, mielőtt csúcsra értem.",
            "Lábbal is kiválóan játszom, indítom a támadásokat.",
            "Brazil kapus vagyok a Liverpoolban."
          ],
          difficulty: 2,
          funFact: "Egyszer a hosszabbításban fejjel szerzett győztes gólt a Liverpoolnak.",
          distractors: ["Ederson", "Cláudio Bravo", "Marc-André ter Stegen"]
        },
        {
          name: "Ederson",
          clues: [
            "A Benficából igazoltam az angol élvonalba.",
            "Hosszú, pontos kirúgásaimmal indítok támadásokat a térfél túloldalára.",
            "Lábtechnikám egy mezőnyjátékoséval vetekszik.",
            "Brazil kapus vagyok a Manchester Cityben."
          ],
          difficulty: 3,
          funFact: "Kirúgásai pontosságáról és hosszáról híres — szinte indító középpályásként játszik.",
          distractors: ["Alisson Becker", "Marc-André ter Stegen", "Cláudio Bravo"]
        },
        {
          name: "Thibaut Courtois",
          clues: [
            "Magasságom révén szinte az egész kaput beterítem.",
            "Az Atlético és a Chelsea után igazoltam jelenlegi klubomba.",
            "Egy BL-döntőben káprázatos teljesítménnyel tartottam meccsben a csapatom.",
            "Belga kapus vagyok a Real Madridban."
          ],
          difficulty: 2,
          funFact: "A 2022-es BL-döntőben kilenc védésével szinte egymaga verte meg a Liverpoolt.",
          distractors: null
        },
        {
          name: "Marc-André ter Stegen",
          clues: [
            "A Borussia Mönchengladbachból igazoltam Spanyolországba.",
            "Lábtechnikám és kifutásaim a játéképítés részévé tesznek.",
            "Sokáig a válogatottban Neuer mögött vártam a lehetőségre.",
            "Német kapus vagyok a Barcelonában."
          ],
          difficulty: 3,
          funFact: "Évekig a világ egyik legjobb kapusa volt, mégis sokáig Neuer mögött szorult a válogatottban.",
          distractors: null
        },
        {
          name: "Jan Oblak",
          clues: [
            "A Benficából igazoltam jelenlegi klubomba rekordösszegért kapusként.",
            "Reflexeimről és higgadtságomról vagyok híres.",
            "Többször elnyertem a spanyol bajnokság legjobb kapusának járó díját.",
            "Szlovén kapus vagyok az Atlético Madridban."
          ],
          difficulty: 3,
          funFact: "Többszörös Zamora-díjas: rekordszor lett a spanyol liga legkevesebb gólt kapó kapusa.",
          distractors: null
        },
        {
          name: "Emiliano Martínez",
          clues: [
            "Sokáig tartalékkapusként vártam a nagy lehetőségre Angliában.",
            "Tizenegyespárbajokban szinte verhetetlen, fejbe játszó vagyok.",
            "2022-ben világbajnok lettem, és elnyertem a torna legjobb kapusának járó díját.",
            "Argentin kapus vagyok, az Aston Villában."
          ],
          difficulty: 2,
          funFact: "A 2022-es vb-n a tizenegyespárbajok és egy utolsó pillanatos lábvédés hőse volt.",
          distractors: null
        },
        {
          name: "Peter Schmeichel",
          clues: [
            "Robbanékony, „csillag alakú\" vetődéseimről voltam híres.",
            "1992-ben hazámmal szenzációs Eb-győzelmet arattam.",
            "A Manchester United triplázó csapatának kapusa voltam 1999-ben.",
            "Dán kapuslegenda vagyok, fiam szintén válogatott kapus lett."
          ],
          difficulty: 3,
          funFact: "Fia, Kasper Schmeichel szintén a dán válogatott kapusa lett.",
          distractors: null
        }
      ]
    }
  ]
};
