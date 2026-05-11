const API_BASE = 'https://pokeapi.co/api/v2';

// 자동 생성 (scripts/build-korean-map.js) — 새 세대 추가 시 스크립트 재실행
const KOREAN_TO_ENGLISH = {
  '이상해씨': 'bulbasaur',
  '이상해풀': 'ivysaur',
  '이상해꽃': 'venusaur',
  '파이리': 'charmander',
  '리자드': 'charmeleon',
  '리자몽': 'charizard',
  '꼬부기': 'squirtle',
  '어니부기': 'wartortle',
  '거북왕': 'blastoise',
  '캐터피': 'caterpie',
  '단데기': 'metapod',
  '버터플': 'butterfree',
  '뿔충이': 'weedle',
  '딱충이': 'kakuna',
  '독침붕': 'beedrill',
  '구구': 'pidgey',
  '피죤': 'pidgeotto',
  '피죤투': 'pidgeot',
  '꼬렛': 'rattata',
  '레트라': 'raticate',
  '깨비참': 'spearow',
  '깨비드릴조': 'fearow',
  '아보': 'ekans',
  '아보크': 'arbok',
  '피카츄': 'pikachu',
  '라이츄': 'raichu',
  '모래두지': 'sandshrew',
  '고지': 'sandslash',
  '니드런♀': 'nidoran-f',
  '니드리나': 'nidorina',
  '니드퀸': 'nidoqueen',
  '니드런♂': 'nidoran-m',
  '니드리노': 'nidorino',
  '니드킹': 'nidoking',
  '삐삐': 'clefairy',
  '픽시': 'clefable',
  '식스테일': 'vulpix',
  '나인테일': 'ninetales',
  '푸린': 'jigglypuff',
  '푸크린': 'wigglytuff',
  '주뱃': 'zubat',
  '골뱃': 'golbat',
  '뚜벅쵸': 'oddish',
  '냄새꼬': 'gloom',
  '라플레시아': 'vileplume',
  '파라스': 'paras',
  '파라섹트': 'parasect',
  '콘팡': 'venonat',
  '도나리': 'venomoth',
  '디그다': 'diglett',
  '닥트리오': 'dugtrio',
  '나옹': 'meowth',
  '페르시온': 'persian',
  '고라파덕': 'psyduck',
  '골덕': 'golduck',
  '망키': 'mankey',
  '성원숭': 'primeape',
  '가디': 'growlithe',
  '윈디': 'arcanine',
  '발챙이': 'poliwag',
  '슈륙챙이': 'poliwhirl',
  '강챙이': 'poliwrath',
  '캐이시': 'abra',
  '윤겔라': 'kadabra',
  '후딘': 'alakazam',
  '알통몬': 'machop',
  '근육몬': 'machoke',
  '괴력몬': 'machamp',
  '모다피': 'bellsprout',
  '우츠동': 'weepinbell',
  '우츠보트': 'victreebel',
  '왕눈해': 'tentacool',
  '독파리': 'tentacruel',
  '꼬마돌': 'geodude',
  '데구리': 'graveler',
  '딱구리': 'golem',
  '포니타': 'ponyta',
  '날쌩마': 'rapidash',
  '야돈': 'slowpoke',
  '야도란': 'slowbro',
  '코일': 'magnemite',
  '레어코일': 'magneton',
  '파오리': 'farfetchd',
  '두두': 'doduo',
  '두트리오': 'dodrio',
  '쥬쥬': 'seel',
  '쥬레곤': 'dewgong',
  '질퍽이': 'grimer',
  '질뻐기': 'muk',
  '셀러': 'shellder',
  '파르셀': 'cloyster',
  '고오스': 'gastly',
  '고우스트': 'haunter',
  '팬텀': 'gengar',
  '롱스톤': 'onix',
  '슬리프': 'drowzee',
  '슬리퍼': 'hypno',
  '크랩': 'krabby',
  '킹크랩': 'kingler',
  '찌리리공': 'voltorb',
  '붐볼': 'electrode',
  '아라리': 'exeggcute',
  '나시': 'exeggutor',
  '탕구리': 'cubone',
  '텅구리': 'marowak',
  '시라소몬': 'hitmonlee',
  '홍수몬': 'hitmonchan',
  '내루미': 'lickitung',
  '또가스': 'koffing',
  '또도가스': 'weezing',
  '뿔카노': 'rhyhorn',
  '코뿌리': 'rhydon',
  '럭키': 'chansey',
  '덩쿠리': 'tangela',
  '캥카': 'kangaskhan',
  '쏘드라': 'horsea',
  '시드라': 'seadra',
  '콘치': 'goldeen',
  '왕콘치': 'seaking',
  '별가사리': 'staryu',
  '아쿠스타': 'starmie',
  '마임맨': 'mr-mime',
  '스라크': 'scyther',
  '루주라': 'jynx',
  '에레브': 'electabuzz',
  '마그마': 'magmar',
  '쁘사이저': 'pinsir',
  '켄타로스': 'tauros',
  '잉어킹': 'magikarp',
  '갸라도스': 'gyarados',
  '라프라스': 'lapras',
  '메타몽': 'ditto',
  '이브이': 'eevee',
  '샤미드': 'vaporeon',
  '쥬피썬더': 'jolteon',
  '부스터': 'flareon',
  '폴리곤': 'porygon',
  '암나이트': 'omanyte',
  '암스타': 'omastar',
  '투구': 'kabuto',
  '투구푸스': 'kabutops',
  '프테라': 'aerodactyl',
  '잠만보': 'snorlax',
  '프리져': 'articuno',
  '썬더': 'zapdos',
  '파이어': 'moltres',
  '미뇽': 'dratini',
  '신뇽': 'dragonair',
  '망나뇽': 'dragonite',
  '뮤츠': 'mewtwo',
  '뮤': 'mew',
  '치코리타': 'chikorita',
  '베이리프': 'bayleef',
  '메가니움': 'meganium',
  '브케인': 'cyndaquil',
  '마그케인': 'quilava',
  '블레이범': 'typhlosion',
  '리아코': 'totodile',
  '엘리게이': 'croconaw',
  '장크로다일': 'feraligatr',
  '꼬리선': 'sentret',
  '다꼬리': 'furret',
  '부우부': 'hoothoot',
  '야부엉': 'noctowl',
  '레디바': 'ledyba',
  '레디안': 'ledian',
  '페이검': 'spinarak',
  '아리아도스': 'ariados',
  '크로뱃': 'crobat',
  '초라기': 'chinchou',
  '랜턴': 'lanturn',
  '피츄': 'pichu',
  '삐': 'cleffa',
  '푸푸린': 'igglybuff',
  '토게피': 'togepi',
  '토게틱': 'togetic',
  '네이티': 'natu',
  '네이티오': 'xatu',
  '메리프': 'mareep',
  '보송송': 'flaaffy',
  '전룡': 'ampharos',
  '아르코': 'bellossom',
  '마릴': 'marill',
  '마릴리': 'azumarill',
  '꼬지모': 'sudowoodo',
  '왕구리': 'politoed',
  '통통코': 'hoppip',
  '두코': 'skiploom',
  '솜솜코': 'jumpluff',
  '에이팜': 'aipom',
  '해너츠': 'sunkern',
  '해루미': 'sunflora',
  '왕자리': 'yanma',
  '우파': 'wooper',
  '누오': 'quagsire',
  '에브이': 'espeon',
  '블래키': 'umbreon',
  '니로우': 'murkrow',
  '야도킹': 'slowking',
  '무우마': 'misdreavus',
  '안농': 'unown',
  '마자용': 'wobbuffet',
  '키링키': 'girafarig',
  '피콘': 'pineco',
  '쏘콘': 'forretress',
  '노고치': 'dunsparce',
  '글라이거': 'gligar',
  '강철톤': 'steelix',
  '블루': 'snubbull',
  '그랑블루': 'granbull',
  '침바루': 'qwilfish',
  '핫삼': 'scizor',
  '단단지': 'shuckle',
  '헤라크로스': 'heracross',
  '포푸니': 'sneasel',
  '깜지곰': 'teddiursa',
  '링곰': 'ursaring',
  '마그마그': 'slugma',
  '마그카르고': 'magcargo',
  '꾸꾸리': 'swinub',
  '메꾸리': 'piloswine',
  '코산호': 'corsola',
  '총어': 'remoraid',
  '대포무노': 'octillery',
  '딜리버드': 'delibird',
  '만타인': 'mantine',
  '무장조': 'skarmory',
  '델빌': 'houndour',
  '헬가': 'houndoom',
  '킹드라': 'kingdra',
  '코코리': 'phanpy',
  '코리갑': 'donphan',
  '폴리곤2': 'porygon2',
  '노라키': 'stantler',
  '루브도': 'smeargle',
  '배루키': 'tyrogue',
  '카포에라': 'hitmontop',
  '뽀뽀라': 'smoochum',
  '에레키드': 'elekid',
  '마그비': 'magby',
  '밀탱크': 'miltank',
  '해피너스': 'blissey',
  '라이코': 'raikou',
  '앤테이': 'entei',
  '스이쿤': 'suicune',
  '애버라스': 'larvitar',
  '데기라스': 'pupitar',
  '마기라스': 'tyranitar',
  '루기아': 'lugia',
  '칠색조': 'ho-oh',
  '세레비': 'celebi',
  '나무지기': 'treecko',
  '나무돌이': 'grovyle',
  '나무킹': 'sceptile',
  '아차모': 'torchic',
  '영치코': 'combusken',
  '번치코': 'blaziken',
  '물짱이': 'mudkip',
  '늪짱이': 'marshtomp',
  '대짱이': 'swampert',
  '포챠나': 'poochyena',
  '그라에나': 'mightyena',
  '지그제구리': 'zigzagoon',
  '직구리': 'linoone',
  '개무소': 'wurmple',
  '실쿤': 'silcoon',
  '뷰티플라이': 'beautifly',
  '카스쿤': 'cascoon',
  '독케일': 'dustox',
  '연꽃몬': 'lotad',
  '로토스': 'lombre',
  '로파파': 'ludicolo',
  '도토링': 'seedot',
  '잎새코': 'nuzleaf',
  '다탱구': 'shiftry',
  '테일로': 'taillow',
  '스왈로': 'swellow',
  '갈모매': 'wingull',
  '패리퍼': 'pelipper',
  '랄토스': 'ralts',
  '킬리아': 'kirlia',
  '가디안': 'gardevoir',
  '비구술': 'surskit',
  '비나방': 'masquerain',
  '버섯꼬': 'shroomish',
  '버섯모': 'breloom',
  '게을로': 'slakoth',
  '발바로': 'vigoroth',
  '게을킹': 'slaking',
  '토중몬': 'nincada',
  '아이스크': 'ninjask',
  '껍질몬': 'shedinja',
  '소곤룡': 'whismur',
  '노공룡': 'loudred',
  '폭음룡': 'exploud',
  '마크탕': 'makuhita',
  '하리뭉': 'hariyama',
  '루리리': 'azurill',
  '코코파스': 'nosepass',
  '에나비': 'skitty',
  '델케티': 'delcatty',
  '깜까미': 'sableye',
  '입치트': 'mawile',
  '가보리': 'aron',
  '갱도라': 'lairon',
  '보스로라': 'aggron',
  '요가랑': 'meditite',
  '요가램': 'medicham',
  '썬더라이': 'electrike',
  '썬더볼트': 'manectric',
  '플러시': 'plusle',
  '마이농': 'minun',
  '볼비트': 'volbeat',
  '네오비트': 'illumise',
  '로젤리아': 'roselia',
  '꼴깍몬': 'gulpin',
  '꿀꺽몬': 'swalot',
  '샤프니아': 'carvanha',
  '샤크니아': 'sharpedo',
  '고래왕자': 'wailmer',
  '고래왕': 'wailord',
  '둔타': 'numel',
  '폭타': 'camerupt',
  '코터스': 'torkoal',
  '피그점프': 'spoink',
  '피그킹': 'grumpig',
  '얼루기': 'spinda',
  '톱치': 'trapinch',
  '비브라바': 'vibrava',
  '플라이곤': 'flygon',
  '선인왕': 'cacnea',
  '밤선인': 'cacturne',
  '파비코': 'swablu',
  '파비코리': 'altaria',
  '쟝고': 'zangoose',
  '세비퍼': 'seviper',
  '루나톤': 'lunatone',
  '솔록': 'solrock',
  '미꾸리': 'barboach',
  '메깅': 'whiscash',
  '가재군': 'corphish',
  '가재장군': 'crawdaunt',
  '오뚝군': 'baltoy',
  '점토도리': 'claydol',
  '릴링': 'lileep',
  '릴리요': 'cradily',
  '아노딥스': 'anorith',
  '아말도': 'armaldo',
  '빈티나': 'feebas',
  '밀로틱': 'milotic',
  '캐스퐁': 'castform',
  '켈리몬': 'kecleon',
  '어둠대신': 'shuppet',
  '다크펫': 'banette',
  '해골몽': 'duskull',
  '미라몽': 'dusclops',
  '트로피우스': 'tropius',
  '치렁': 'chimecho',
  '앱솔': 'absol',
  '마자': 'wynaut',
  '눈꼬마': 'snorunt',
  '얼음귀신': 'glalie',
  '대굴레오': 'spheal',
  '씨레오': 'sealeo',
  '씨카이저': 'walrein',
  '진주몽': 'clamperl',
  '헌테일': 'huntail',
  '분홍장이': 'gorebyss',
  '시라칸': 'relicanth',
  '사랑동이': 'luvdisc',
  '아공이': 'bagon',
  '쉘곤': 'shelgon',
  '보만다': 'salamence',
  '메탕': 'beldum',
  '메탕구': 'metang',
  '메타그로스': 'metagross',
  '레지락': 'regirock',
  '레지아이스': 'regice',
  '레지스틸': 'registeel',
  '라티아스': 'latias',
  '라티오스': 'latios',
  '가이오가': 'kyogre',
  '그란돈': 'groudon',
  '레쿠쟈': 'rayquaza',
  '지라치': 'jirachi',
  '테오키스': 'deoxys',
  '모부기': 'turtwig',
  '수풀부기': 'grotle',
  '토대부기': 'torterra',
  '불꽃숭이': 'chimchar',
  '파이숭이': 'monferno',
  '초염몽': 'infernape',
  '팽도리': 'piplup',
  '팽태자': 'prinplup',
  '엠페르트': 'empoleon',
  '찌르꼬': 'starly',
  '찌르버드': 'staravia',
  '찌르호크': 'staraptor',
  '비버니': 'bidoof',
  '비버통': 'bibarel',
  '귀뚤뚜기': 'kricketot',
  '귀뚤톡크': 'kricketune',
  '꼬링크': 'shinx',
  '럭시오': 'luxio',
  '렌트라': 'luxray',
  '꼬몽울': 'budew',
  '로즈레이드': 'roserade',
  '두개도스': 'cranidos',
  '램펄드': 'rampardos',
  '방패톱스': 'shieldon',
  '바리톱스': 'bastiodon',
  '도롱충이': 'burmy',
  '도롱마담': 'wormadam',
  '나메일': 'mothim',
  '세꿀버리': 'combee',
  '비퀸': 'vespiquen',
  '파치리스': 'pachirisu',
  '브이젤': 'buizel',
  '플로젤': 'floatzel',
  '체리버': 'cherubi',
  '체리꼬': 'cherrim',
  '깝질무': 'shellos',
  '트리토돈': 'gastrodon',
  '겟핸보숭': 'ambipom',
  '흔들풍손': 'drifloon',
  '둥실라이드': 'drifblim',
  '이어롤': 'buneary',
  '이어롭': 'lopunny',
  '무우마직': 'mismagius',
  '돈크로우': 'honchkrow',
  '나옹마': 'glameow',
  '몬냥이': 'purugly',
  '랑딸랑': 'chingling',
  '스컹뿡': 'stunky',
  '스컹탱크': 'skuntank',
  '동미러': 'bronzor',
  '동탁군': 'bronzong',
  '꼬지지': 'bonsly',
  '흉내내': 'mime-jr',
  '핑복': 'happiny',
  '페라페': 'chatot',
  '화강돌': 'spiritomb',
  '딥상어동': 'gible',
  '한바이트': 'gabite',
  '한카리아스': 'garchomp',
  '먹고자': 'munchlax',
  '리오르': 'riolu',
  '루카리오': 'lucario',
  '히포포타스': 'hippopotas',
  '하마돈': 'hippowdon',
  '스콜피': 'skorupi',
  '드래피온': 'drapion',
  '삐딱구리': 'croagunk',
  '독개굴': 'toxicroak',
  '무스틈니': 'carnivine',
  '형광어': 'finneon',
  '네오라이트': 'lumineon',
  '타만타': 'mantyke',
  '눈쓰개': 'snover',
  '눈설왕': 'abomasnow',
  '포푸니라': 'weavile',
  '자포코일': 'magnezone',
  '내룸벨트': 'lickilicky',
  '거대코뿌리': 'rhyperior',
  '덩쿠림보': 'tangrowth',
  '에레키블': 'electivire',
  '마그마번': 'magmortar',
  '토게키스': 'togekiss',
  '메가자리': 'yanmega',
  '리피아': 'leafeon',
  '글레이시아': 'glaceon',
  '글라이온': 'gliscor',
  '맘모꾸리': 'mamoswine',
  '폴리곤Z': 'porygon-z',
  '엘레이드': 'gallade',
  '대코파스': 'probopass',
  '야느와르몽': 'dusknoir',
  '눈여아': 'froslass',
  '로토무': 'rotom',
  '유크시': 'uxie',
  '엠라이트': 'mesprit',
  '아그놈': 'azelf',
  '디아루가': 'dialga',
  '펄기아': 'palkia',
  '히드런': 'heatran',
  '레지기가스': 'regigigas',
  '기라티나': 'giratina',
  '크레세리아': 'cresselia',
  '피오네': 'phione',
  '마나피': 'manaphy',
  '다크라이': 'darkrai',
  '쉐이미': 'shaymin',
  '아르세우스': 'arceus',
  '비크티니': 'victini',
  '주리비얀': 'snivy',
  '샤비': 'servine',
  '샤로다': 'serperior',
  '뚜꾸리': 'tepig',
  '차오꿀': 'pignite',
  '염무왕': 'emboar',
  '수댕이': 'oshawott',
  '쌍검자비': 'dewott',
  '대검귀': 'samurott',
  '보르쥐': 'patrat',
  '보르그': 'watchog',
  '요테리': 'lillipup',
  '하데리어': 'herdier',
  '바랜드': 'stoutland',
  '쌔비냥': 'purrloin',
  '레파르다스': 'liepard',
  '야나프': 'pansage',
  '야나키': 'simisage',
  '바오프': 'pansear',
  '바오키': 'simisear',
  '앗차프': 'panpour',
  '앗차키': 'simipour',
  '몽나': 'munna',
  '몽얌나': 'musharna',
  '콩둘기': 'pidove',
  '유토브': 'tranquill',
  '켄호로우': 'unfezant',
  '줄뮤마': 'blitzle',
  '제브라이카': 'zebstrika',
  '단굴': 'roggenrola',
  '암트르': 'boldore',
  '기가이어스': 'gigalith',
  '또르박쥐': 'woobat',
  '맘박쥐': 'swoobat',
  '두더류': 'drilbur',
  '몰드류': 'excadrill',
  '다부니': 'audino',
  '으랏차': 'timburr',
  '토쇠골': 'gurdurr',
  '노보청': 'conkeldurr',
  '동챙이': 'tympole',
  '두까비': 'palpitoad',
  '두빅굴': 'seismitoad',
  '던지미': 'throh',
  '타격귀': 'sawk',
  '두르보': 'sewaddle',
  '두르쿤': 'swadloon',
  '모아머': 'leavanny',
  '마디네': 'venipede',
  '휠구': 'whirlipede',
  '펜드라': 'scolipede',
  '소미안': 'cottonee',
  '엘풍': 'whimsicott',
  '치릴리': 'petilil',
  '드레디어': 'lilligant',
  '배쓰나이': 'basculin',
  '깜눈크': 'sandile',
  '악비르': 'krokorok',
  '악비아르': 'krookodile',
  '달막화': 'darumaka',
  '불비달마': 'darmanitan',
  '마라카치': 'maractus',
  '돌살이': 'dwebble',
  '암팰리스': 'crustle',
  '곤율랭': 'scraggy',
  '곤율거니': 'scrafty',
  '심보러': 'sigilyph',
  '데스마스': 'yamask',
  '데스니칸': 'cofagrigus',
  '프로토가': 'tirtouga',
  '늑골라': 'carracosta',
  '아켄': 'archen',
  '아케오스': 'archeops',
  '깨봉이': 'trubbish',
  '더스트나': 'garbodor',
  '조로아': 'zorua',
  '조로아크': 'zoroark',
  '치라미': 'minccino',
  '치라치노': 'cinccino',
  '고디탱': 'gothita',
  '고디보미': 'gothorita',
  '고디모아젤': 'gothitelle',
  '유니란': 'solosis',
  '듀란': 'duosion',
  '란쿨루스': 'reuniclus',
  '꼬지보리': 'ducklett',
  '스완나': 'swanna',
  '바닐프티': 'vanillite',
  '바닐리치': 'vanillish',
  '배바닐라': 'vanilluxe',
  '사철록': 'deerling',
  '바라철록': 'sawsbuck',
  '에몽가': 'emolga',
  '딱정곤': 'karrablast',
  '슈바르고': 'escavalier',
  '깜놀버슬': 'foongus',
  '뽀록나': 'amoonguss',
  '탱그릴': 'frillish',
  '탱탱겔': 'jellicent',
  '맘복치': 'alomomola',
  '파쪼옥': 'joltik',
  '전툴라': 'galvantula',
  '철시드': 'ferroseed',
  '너트령': 'ferrothorn',
  '기어르': 'klink',
  '기기어르': 'klang',
  '기기기어르': 'klinklang',
  '저리어': 'tynamo',
  '저리릴': 'eelektrik',
  '저리더프': 'eelektross',
  '리그레': 'elgyem',
  '벰크': 'beheeyem',
  '불켜미': 'litwick',
  '램프라': 'lampent',
  '샹델라': 'chandelure',
  '터검니': 'axew',
  '액슨도': 'fraxure',
  '액스라이즈': 'haxorus',
  '코고미': 'cubchoo',
  '툰베어': 'beartic',
  '프리지오': 'cryogonal',
  '쪼마리': 'shelmet',
  '어지리더': 'accelgor',
  '메더': 'stunfisk',
  '비조푸': 'mienfoo',
  '비조도': 'mienshao',
  '크리만': 'druddigon',
  '골비람': 'golett',
  '골루그': 'golurk',
  '자망칼': 'pawniard',
  '절각참': 'bisharp',
  '버프론': 'bouffalant',
  '수리둥보': 'rufflet',
  '워글': 'braviary',
  '벌차이': 'vullaby',
  '버랜지나': 'mandibuzz',
  '앤티골': 'heatmor',
  '아이앤트': 'durant',
  '모노두': 'deino',
  '디헤드': 'zweilous',
  '삼삼드래': 'hydreigon',
  '활화르바': 'larvesta',
  '불카모스': 'volcarona',
  '코바르온': 'cobalion',
  '테라키온': 'terrakion',
  '비리디온': 'virizion',
  '토네로스': 'tornadus',
  '볼트로스': 'thundurus',
  '레시라무': 'reshiram',
  '제크로무': 'zekrom',
  '랜드로스': 'landorus',
  '큐레무': 'kyurem',
  '케르디오': 'keldeo',
  '메로엣타': 'meloetta',
  '게노세크트': 'genesect',
  '도치마론': 'chespin',
  '도치보구': 'quilladin',
  '브리가론': 'chesnaught',
  '푸호꼬': 'fennekin',
  '테르나': 'braixen',
  '마폭시': 'delphox',
  '개구마르': 'froakie',
  '개굴반장': 'frogadier',
  '개굴닌자': 'greninja',
  '파르빗': 'bunnelby',
  '파르토': 'diggersby',
  '화살꼬빈': 'fletchling',
  '불화살빈': 'fletchinder',
  '파이어로': 'talonflame',
  '분이벌레': 'scatterbug',
  '분떠도리': 'spewpa',
  '비비용': 'vivillon',
  '레오꼬': 'litleo',
  '화염레오': 'pyroar',
  '플라베베': 'flabebe',
  '플라엣테': 'floette',
  '플라제스': 'florges',
  '메이클': 'skiddo',
  '고고트': 'gogoat',
  '판짱': 'pancham',
  '부란다': 'pangoro',
  '트리미앙': 'furfrou',
  '냐스퍼': 'espurr',
  '냐오닉스': 'meowstic',
  '단칼빙': 'honedge',
  '쌍검킬': 'doublade',
  '킬가르도': 'aegislash',
  '슈쁘': 'spritzee',
  '프레프티르': 'aromatisse',
  '나룸퍼프': 'swirlix',
  '나루림': 'slurpuff',
  '오케이징': 'inkay',
  '칼라마네로': 'malamar',
  '거북손손': 'binacle',
  '거북손데스': 'barbaracle',
  '수레기': 'skrelp',
  '드래캄': 'dragalge',
  '완철포': 'clauncher',
  '블로스터': 'clawitzer',
  '목도리키텔': 'helioptile',
  '일레도리자드': 'heliolisk',
  '티고라스': 'tyrunt',
  '견고라스': 'tyrantrum',
  '아마루스': 'amaura',
  '아마루르가': 'aurorus',
  '님피아': 'sylveon',
  '루차불': 'hawlucha',
  '데덴네': 'dedenne',
  '멜리시': 'carbink',
  '미끄메라': 'goomy',
  '미끄네일': 'sliggoo',
  '미끄래곤': 'goodra',
  '클레피': 'klefki',
  '나목령': 'phantump',
  '대로트': 'trevenant',
  '호바귀': 'pumpkaboo',
  '펌킨인': 'gourgeist',
  '꽁어름': 'bergmite',
  '크레베이스': 'avalugg',
  '음뱃': 'noibat',
  '음번': 'noivern',
  '제르네아스': 'xerneas',
  '이벨타르': 'yveltal',
  '지가르데': 'zygarde',
  '디안시': 'diancie',
  '후파': 'hoopa',
  '볼케니온': 'volcanion',
  '나몰빼미': 'rowlet',
  '빼미스로우': 'dartrix',
  '모크나이퍼': 'decidueye',
  '냐오불': 'litten',
  '냐오히트': 'torracat',
  '어흥염': 'incineroar',
  '누리공': 'popplio',
  '키요공': 'brionne',
  '누리레느': 'primarina',
  '콕코구리': 'pikipek',
  '크라파': 'trumbeak',
  '왕큰부리': 'toucannon',
  '영구스': 'yungoos',
  '형사구스': 'gumshoos',
  '턱지충이': 'grubbin',
  '전지충이': 'charjabug',
  '투구뿌논': 'vikavolt',
  '오기지게': 'crabrawler',
  '모단단게': 'crabominable',
  '춤추새': 'oricorio',
  '에블리': 'cutiefly',
  '에리본': 'ribombee',
  '암멍이': 'rockruff',
  '루가루암': 'lycanroc',
  '약어리': 'wishiwashi',
  '시마사리': 'mareanie',
  '더시마사리': 'toxapex',
  '머드나기': 'mudbray',
  '만마드': 'mudsdale',
  '물거미': 'dewpider',
  '깨비물거미': 'araquanid',
  '짜랑랑': 'fomantis',
  '라란티스': 'lurantis',
  '자마슈': 'morelull',
  '마셰이드': 'shiinotic',
  '야도뇽': 'salandit',
  '염뉴트': 'salazzle',
  '포곰곰': 'stufful',
  '이븐곰': 'bewear',
  '달콤아': 'bounsweet',
  '달무리나': 'steenee',
  '달코퀸': 'tsareena',
  '큐아링': 'comfey',
  '하랑우탄': 'oranguru',
  '내던숭이': 'passimian',
  '꼬시레': 'wimpod',
  '갑주무사': 'golisopod',
  '모래꿍': 'sandygast',
  '모래성이당': 'palossand',
  '해무기': 'pyukumuku',
  '타입:널': 'type-null',
  '실버디': 'silvally',
  '메테노': 'minior',
  '자말라': 'komala',
  '폭거북스': 'turtonator',
  '토게데마루': 'togedemaru',
  '따라큐': 'mimikyu',
  '치갈기': 'bruxish',
  '할비롱': 'drampa',
  '타타륜': 'dhelmise',
  '짜랑꼬': 'jangmo-o',
  '짜랑고우': 'hakamo-o',
  '짜랑고우거': 'kommo-o',
  '카푸꼬꼬꼭': 'tapu-koko',
  '카푸나비나': 'tapu-lele',
  '카푸브루루': 'tapu-bulu',
  '카푸느지느': 'tapu-fini',
  '코스모그': 'cosmog',
  '코스모움': 'cosmoem',
  '솔가레오': 'solgaleo',
  '루나아라': 'lunala',
  '텅비드': 'nihilego',
  '매시붕': 'buzzwole',
  '페로코체': 'pheromosa',
  '전수목': 'xurkitree',
  '철화구야': 'celesteela',
  '종이신도': 'kartana',
  '악식킹': 'guzzlord',
  '네크로즈마': 'necrozma',
  '마기아나': 'magearna',
  '마샤도': 'marshadow',
  '베베놈': 'poipole',
  '아고용': 'naganadel',
  '차곡차곡': 'stakataka',
  '두파팡': 'blacephalon',
  '제라오라': 'zeraora',
  '멜탄': 'meltan',
  '멜메탈': 'melmetal',
  '흥나숭': 'grookey',
  '채키몽': 'thwackey',
  '고릴타': 'rillaboom',
  '염버니': 'scorbunny',
  '래비풋': 'raboot',
  '에이스번': 'cinderace',
  '울머기': 'sobble',
  '누겔레온': 'drizzile',
  '인텔리레온': 'inteleon',
  '탐리스': 'skwovet',
  '요씽리스': 'greedent',
  '파라꼬': 'rookidee',
  '파크로우': 'corvisquire',
  '아머까오': 'corviknight',
  '두루지벌레': 'blipbug',
  '레돔벌레': 'dottler',
  '이올브': 'orbeetle',
  '훔처우': 'nickit',
  '폭슬라이': 'thievul',
  '꼬모카': 'gossifleur',
  '백솜모카': 'eldegoss',
  '우르': 'wooloo',
  '배우르': 'dubwool',
  '깨물부기': 'chewtle',
  '갈가부기': 'drednaw',
  '멍파치': 'yamper',
  '펄스멍': 'boltund',
  '탄동': 'rolycoly',
  '탄차곤': 'carkol',
  '석탄산': 'coalossal',
  '과사삭벌레': 'applin',
  '애프룡': 'flapple',
  '단지래플': 'appletun',
  '모래뱀': 'silicobra',
  '사다이사': 'sandaconda',
  '윽우지': 'cramorant',
  '찌로꼬치': 'arrokuda',
  '꼬치조': 'barraskewda',
  '일레즌': 'toxel',
  '스트린더': 'toxtricity',
  '태우지네': 'sizzlipede',
  '다태우지네': 'centiskorch',
  '때때무노': 'clobbopus',
  '케오퍼스': 'grapploct',
  '데인차': 'sinistea',
  '포트데스': 'polteageist',
  '몸지브림': 'hatenna',
  '손지브림': 'hattrem',
  '브리무음': 'hatterene',
  '메롱꿍': 'impidimp',
  '쏘겨모': 'morgrem',
  '오롱털': 'grimmsnarl',
  '가로막구리': 'obstagoon',
  '나이킹': 'perrserker',
  '산호르곤': 'cursola',
  '창파나이트': 'sirfetchd',
  '마임꽁꽁': 'mr-rime',
  '데스판': 'runerigus',
  '마빌크': 'milcery',
  '마휘핑': 'alcremie',
  '대여르': 'falinks',
  '찌르성게': 'pincurchin',
  '누니머기': 'snom',
  '모스노우': 'frosmoth',
  '돌헨진': 'stonjourner',
  '빙큐보': 'eiscue',
  '에써르': 'indeedee',
  '모르페코': 'morpeko',
  '끼리동': 'cufant',
  '대왕끼리동': 'copperajah',
  '파치래곤': 'dracozolt',
  '파치르돈': 'arctozolt',
  '어래곤': 'dracovish',
  '어치르돈': 'arctovish',
  '두랄루돈': 'duraludon',
  '드라꼰': 'dreepy',
  '드래런치': 'drakloak',
  '드래펄트': 'dragapult',
  '자시안': 'zacian',
  '자마젠타': 'zamazenta',
  '무한다이노': 'eternatus',
  '치고마': 'kubfu',
  '우라오스': 'urshifu',
  '자루도': 'zarude',
  '레지에레키': 'regieleki',
  '레지드래고': 'regidrago',
  '블리자포스': 'glastrier',
  '레이스포스': 'spectrier',
  '버드렉스': 'calyrex',
  '신비록': 'wyrdeer',
  '사마자르': 'kleavor',
  '다투곰': 'ursaluna',
  '대쓰여너': 'basculegion',
  '포푸니크': 'sneasler',
  '장침바루': 'overqwil',
  '러브로스': 'enamorus',
  '나오하': 'sprigatito',
  '나로테': 'floragato',
  '마스카나': 'meowscarada',
  '뜨아거': 'fuecoco',
  '악뜨거': 'crocalor',
  '라우드본': 'skeledirge',
  '꾸왁스': 'quaxly',
  '아꾸왁': 'quaxwell',
  '웨이니발': 'quaquaval',
  '맛보돈': 'lechonk',
  '퍼퓨돈': 'oinkologne',
  '타랜툴라': 'tarountula',
  '트래피더': 'spidops',
  '콩알뚜기': 'nymble',
  '엑스레그': 'lokix',
  '빠모': 'pawmi',
  '빠모트': 'pawmo',
  '빠르모트': 'pawmot',
  '두리쥐': 'tandemaus',
  '파밀리쥐': 'maushold',
  '쫀도기': 'fidough',
  '바우첼': 'dachsbun',
  '미니브': 'smoliv',
  '올리뇨': 'dolliv',
  '올리르바': 'arboliva',
  '시비꼬': 'squawkabilly',
  '베베솔트': 'nacli',
  '스태솔트': 'naclstack',
  '콜로솔트': 'garganacl',
  '카르본': 'charcadet',
  '카디나르마': 'armarouge',
  '파라블레이즈': 'ceruledge',
  '빈나두': 'tadbulb',
  '찌리배리': 'bellibolt',
  '찌리비': 'wattrel',
  '찌리비크': 'kilowattrel',
  '오라티프': 'maschiff',
  '마피티프': 'mabosstiff',
  '땃쭈르': 'shroodle',
  '태깅구르': 'grafaiai',
  '그푸리': 'bramblin',
  '공푸리': 'brambleghast',
  '들눈해': 'toedscool',
  '육파리': 'toedscruel',
  '절벼게': 'klawf',
  '캡싸이': 'capsakid',
  '스코빌런': 'scovillain',
  '구르데': 'rellor',
  '베라카스': 'rabsca',
  '하느라기': 'flittle',
  '클레스퍼트라': 'espathra',
  '어리짱': 'tinkatink',
  '벼리짱': 'tinkatuff',
  '두드리짱': 'tinkaton',
  '바다그다': 'wiglett',
  '바닥트리오': 'wugtrio',
  '떨구새': 'bombirdier',
  '맨돌핀': 'finizen',
  '돌핀맨': 'palafin',
  '부르롱': 'varoom',
  '부르르룸': 'revavroom',
  '모토마': 'cyclizar',
  '꿈트렁': 'orthworm',
  '초롱순': 'glimmet',
  '킬라플로르': 'glimmora',
  '망망이': 'greavard',
  '묘두기': 'houndstone',
  '꼬이밍고': 'flamigo',
  '터벅고래': 'cetoddle',
  '우락고래': 'cetitan',
  '가비루사': 'veluza',
  '어써러셔': 'dondozo',
  '싸리용': 'tatsugiri',
  '저승갓숭': 'annihilape',
  '토오': 'clodsire',
  '키키링': 'farigiraf',
  '노고고치': 'dudunsparce',
  '대도각참': 'kingambit',
  '위대한엄니': 'great-tusk',
  '우렁찬꼬리': 'scream-tail',
  '사나운버섯': 'brute-bonnet',
  '날개치는머리': 'flutter-mane',
  '땅을기는날개': 'slither-wing',
  '모래털가죽': 'sandy-shocks',
  '무쇠바퀴': 'iron-treads',
  '무쇠보따리': 'iron-bundle',
  '무쇠손': 'iron-hands',
  '무쇠머리': 'iron-jugulis',
  '무쇠독나방': 'iron-moth',
  '무쇠가시': 'iron-thorns',
  '드니차': 'frigibax',
  '드니꽁': 'arctibax',
  '드닐레이브': 'baxcalibur',
  '모으령': 'gimmighoul',
  '타부자고': 'gholdengo',
  '총지엔': 'wo-chien',
  '파오젠': 'chien-pao',
  '딩루': 'ting-lu',
  '위유이': 'chi-yu',
  '고동치는달': 'roaring-moon',
  '무쇠무인': 'iron-valiant',
  '코라이돈': 'koraidon',
  '미라이돈': 'miraidon',
  '굽이치는물결': 'walking-wake',
  '무쇠잎새': 'iron-leaves',
  '과미르': 'dipplin',
  '차데스': 'poltchageist',
  '그우린차': 'sinistcha',
  '조타구': 'okidogi',
  '이야후': 'munkidori',
  '기로치': 'fezandipiti',
  '오거폰': 'ogerpon',
  '브리두라스': 'archaludon',
  '과미드라': 'hydrapple',
  '꿰뚫는화염': 'gouging-fire',
  '날뛰는우레': 'raging-bolt',
  '무쇠암석': 'iron-boulder',
  '무쇠감투': 'iron-crown',
  '테라파고스': 'terapagos',
  '복숭악동': 'pecharunt',
};

// 타입 한국어 이름
const TYPE_KOREAN = {
  normal: '노말', fire: '불꽃', water: '물', electric: '전기',
  grass: '풀', ice: '얼음', fighting: '격투', poison: '독',
  ground: '땅', flying: '비행', psychic: '에스퍼', bug: '벌레',
  rock: '바위', ghost: '고스트', dragon: '드래곤', dark: '악',
  steel: '강철', fairy: '페어리',
};

// 타입 상성표: TYPE_CHART[공격타입][방어타입] = 배율 (1배율은 생략)
const TYPE_CHART = {
  normal:   { rock: 0.5, ghost: 0, steel: 0.5 },
  fire:     { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water:    { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  grass:    { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  ice:      { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison:   { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground:   { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying:   { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic:  { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug:      { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock:     { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost:    { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon:   { dragon: 2, steel: 0.5, fairy: 0 },
  dark:     { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel:    { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy:    { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 },
};

const TYPES_ORDER = [
  'normal','fire','water','grass','electric','ice',
  'fighting','poison','ground','flying','psychic','bug',
  'rock','ghost','dragon','dark','steel','fairy',
];

// 베이비 포켓몬
const BABY_POKEMON = [
  'pichu', 'cleffa', 'igglybuff', 'togepi', 'tyrogue',
  'smoochum', 'elekid', 'magby', 'azurill', 'wynaut',
  'budew', 'chingling', 'bonsly', 'mime-jr', 'happiny',
  'munchlax', 'riolu', 'mantyke', 'toxel',
];

// 색깔 한국어
const COLOR_KOREAN = {
  red: '빨강', blue: '파랑', yellow: '노랑', green: '초록',
  pink: '분홍', purple: '보라', brown: '갈색',
  black: '검정', white: '하양', gray: '회색',
};

// 서식지 한국어
const HABITAT_KOREAN = {
  cave: '동굴', forest: '숲', grassland: '초원', mountain: '산',
  rare: '희귀 지역', 'rough-terrain': '험한 지형', sea: '바다',
  urban: '도시', 'waters-edge': '수변',
};

function getGenderText(genderRate) {
  if (genderRate === -1) return '무성별';
  if (genderRate === 0) return '수컷만 (♂)';
  if (genderRate === 8) return '암컷만 (♀)';
  const femalePercent = Math.round(genderRate / 8 * 100);
  return `♂ ${100 - femalePercent}% / ♀ ${femalePercent}%`;
}

// 거다이맥스 가능 포켓몬 (기본 폼 기준, 검/방패 + DLC)
const GMAX_POKEMON = [
  'venusaur', 'charizard', 'blastoise', 'butterfree',
  'pikachu', 'meowth', 'slowbro', 'machamp', 'gengar',
  'kingler', 'lapras', 'eevee', 'snorlax',
  'garbodor', 'melmetal',
  'rillaboom', 'cinderace', 'inteleon',
  'corviknight', 'orbeetle', 'drednaw', 'coalossal',
  'flapple', 'appletun', 'sandaconda', 'toxtricity',
  'centiskorch', 'hatterene', 'grimmsnarl', 'alcremie',
  'copperajah', 'duraludon', 'urshifu',
];

// 메가진화 가능 포켓몬 (기본 폼 기준)
const MEGA_POKEMON = [
  // 1세대
  'venusaur', 'charizard', 'blastoise', 'beedrill', 'pidgeot',
  'alakazam', 'slowbro', 'gengar', 'kangaskhan', 'pinsir',
  'gyarados', 'aerodactyl', 'mewtwo',
  // 2세대
  'ampharos', 'steelix', 'scizor', 'heracross', 'houndoom', 'tyranitar',
  // 3세대
  'sceptile', 'blaziken', 'swampert', 'gardevoir', 'sableye',
  'mawile', 'aggron', 'medicham', 'manectric', 'sharpedo',
  'camerupt', 'altaria', 'banette', 'absol', 'glalie',
  'salamence', 'metagross', 'latias', 'latios', 'rayquaza',
  // 4세대
  'lopunny', 'garchomp', 'lucario', 'abomasnow', 'gallade',
  // 6세대
  'audino', 'diancie',
];

// 울트라비스트
const ULTRA_BEAST_POKEMON = [
  'nihilego', 'buzzwole', 'pheromosa', 'xurkitree',
  'celesteela', 'kartana', 'guzzlord',
  'poipole', 'naganadel', 'stakataka', 'blacephalon',
];

// 전용 Z기술 데이터 (7세대 Sun/Moon, USUM)
const ZMOVE_DATA = {
  pikachu:     { name: '카타스트로피카',           en: 'Catastropika',              type: 'electric', power: 210,       crystal: '피카슘 Z',     desc: '우정의 힘으로 강력한 전기를 휘감고 적에게 돌진한다!' },
  eevee:       { name: '익스트림 이볼부스트',       en: 'Extreme Evoboost',          type: 'normal',   power: '능력↑↑',  crystal: '이븀 Z',       desc: '진화형 동료들의 힘을 빌려 모든 능력이 2단계씩 상승한다!' },
  snorlax:     { name: '통째로 으스러뜨리기',       en: 'Pulverizing Pancake',       type: 'normal',   power: 210,       crystal: '잠만보Z',      desc: '거대한 몸을 진심으로 던져 상대를 짓이긴다!' },
  mew:         { name: '게네시스 슈퍼노바',         en: 'Genesis Supernova',         type: 'psychic',  power: 185,       crystal: '뮤Z',          desc: '뮤의 신비한 에너지가 초신성처럼 폭발해 필드를 사이코필드로 바꾼다!' },
  decidueye:   { name: '섀도 애로우즈 스트라이크',   en: 'Sinister Arrow Raid',       type: 'ghost',    power: 180,       crystal: '모크나이퍼Z',  desc: '그림자 화살을 끝없이 쏘아 적을 꿰뚫는다!' },
  incineroar:  { name: '발리어블 라리아트',         en: 'Malicious Moonsault',       type: 'dark',     power: 180,       crystal: '어흥염Z',      desc: '거대한 몸을 회전시켜 무자비하게 적을 짓누른다!' },
  primarina:   { name: '심해의 디아바 오케스트라',   en: 'Oceanic Operetta',          type: 'water',    power: 195,       crystal: '누리레느Z',    desc: '아름다운 노래와 함께 거대한 물 풍선이 적을 휘감는다!' },
  lycanroc:    { name: '단애의 검',                 en: 'Splintered Stormshards',    type: 'rock',     power: 190,       crystal: '루가루암Z',    desc: '날카로운 바위 가시들이 단애처럼 솟아올라 적을 베어버린다!' },
  mimikyu:     { name: '이대로 영원히',             en: "Let's Snuggle Forever",     type: 'fairy',    power: 190,       crystal: '따라큐Z',      desc: '꼭 끌어안은 채 영원히 놓아주지 않는다!' },
  'kommo-o':   { name: '클랑고러스 소울블레이즈',   en: 'Clangorous Soulblaze',      type: 'dragon',   power: 185,       crystal: '짜랑고우거Z',  desc: '비늘을 부딪쳐 영혼을 태우는 함성을 내지른다!' },
  'tapu-koko': { name: '가디언 오브 알로라',         en: 'Guardian of Alola',         type: 'fairy',    power: '체력×¾',  crystal: '카푸Z',        desc: '알로라 수호신의 분노가 거대한 권능으로 폭발한다!' },
  'tapu-lele': { name: '가디언 오브 알로라',         en: 'Guardian of Alola',         type: 'fairy',    power: '체력×¾',  crystal: '카푸Z',        desc: '알로라 수호신의 분노가 거대한 권능으로 폭발한다!' },
  'tapu-bulu': { name: '가디언 오브 알로라',         en: 'Guardian of Alola',         type: 'fairy',    power: '체력×¾',  crystal: '카푸Z',        desc: '알로라 수호신의 분노가 거대한 권능으로 폭발한다!' },
  'tapu-fini': { name: '가디언 오브 알로라',         en: 'Guardian of Alola',         type: 'fairy',    power: '체력×¾',  crystal: '카푸Z',        desc: '알로라 수호신의 분노가 거대한 권능으로 폭발한다!' },
  solgaleo:    { name: '라이트닝 선라이즈 스매시',   en: 'Searing Sunraze Smash',     type: 'steel',    power: 200,       crystal: '솔가레오Z',    desc: '태양을 짊어진 야수의 일격이 모든 것을 꿰뚫는다!' },
  lunala:      { name: '다크니스 문라이즈 메일스트롬', en: 'Menacing Moonraze Maelstrom', type: 'ghost',  power: 200,       crystal: '루나아라Z',    desc: '달의 어둠이 휘몰아쳐 모든 것을 휘감아 삼킨다!' },
  necrozma:    { name: '빛이 다하는 하늘로',         en: 'Light That Burns the Sky',  type: 'psychic',  power: 200,       crystal: '울트라네크로Z', desc: '우주의 빛을 한데 모아 하늘 끝까지 꿰뚫어 쏘아낸다!' },
  marshadow:   { name: '혼을 가르는 일곱별 격파',     en: 'Soul-Stealing 7-Star Strike', type: 'fighting', power: 195,    crystal: '마샤도Z',      desc: '7개의 별을 그리며 적의 영혼까지 꿰뚫는다!' },
};
const ZMOVE_POKEMON = Object.keys(ZMOVE_DATA);

// 전설 포켓몬 (is_legendary)
const LEGENDARY_POKEMON = [
  // 1세대
  'articuno', 'zapdos', 'moltres', 'mewtwo',
  // 2세대
  'raikou', 'entei', 'suicune', 'lugia', 'ho-oh',
  // 3세대
  'regirock', 'regice', 'registeel', 'latias', 'latios', 'kyogre', 'groudon', 'rayquaza',
  // 4세대
  'uxie', 'mesprit', 'azelf', 'dialga', 'palkia', 'heatran', 'regigigas', 'giratina', 'cresselia',
  // 5세대
  'cobalion', 'terrakion', 'virizion', 'tornadus', 'thundurus', 'reshiram', 'zekrom', 'landorus', 'kyurem',
  // 6세대
  'xerneas', 'yveltal', 'zygarde',
  // 7세대
  'type-null', 'silvally', 'tapu-koko', 'tapu-lele', 'tapu-bulu', 'tapu-fini',
  'cosmog', 'cosmoem', 'solgaleo', 'lunala', 'necrozma',
  // 8세대
  'zacian', 'zamazenta', 'eternatus', 'kubfu', 'urshifu',
  'regieleki', 'regidrago', 'glastrier', 'spectrier', 'calyrex',
  // 9세대
  'wo-chien', 'chien-pao', 'ting-lu', 'chi-yu', 'koraidon', 'miraidon',
  'okidogi', 'munkidori', 'fezandipiti', 'ogerpon', 'terapagos',
];

// 신화 포켓몬 (is_mythical)
const MYTHICAL_POKEMON = [
  'mew', 'celebi', 'jirachi', 'deoxys',
  'phione', 'manaphy', 'darkrai', 'shaymin', 'arceus',
  'victini', 'keldeo', 'meloetta', 'genesect',
  'diancie', 'hoopa', 'volcanion',
  'magearna', 'marshadow', 'zeraora', 'meltan', 'melmetal',
  'zarude', 'enamorus', 'pecharunt',
];

// 지방(세대) 정보
const REGIONS = {
  1: { name: '관동', en: 'Kanto', gen: 'generation-i' },
  2: { name: '성도', en: 'Johto', gen: 'generation-ii' },
  3: { name: '호연', en: 'Hoenn', gen: 'generation-iii' },
  4: { name: '신오', en: 'Sinnoh', gen: 'generation-iv' },
  5: { name: '하나', en: 'Unova', gen: 'generation-v' },
  6: { name: '칼로스', en: 'Kalos', gen: 'generation-vi' },
  7: { name: '알로라', en: 'Alola', gen: 'generation-vii' },
  8: { name: '가라르', en: 'Galar', gen: 'generation-viii' },
  9: { name: '팔데아', en: 'Paldea', gen: 'generation-ix' },
};

// 지방별 포켓몬 이름 캐시 (API 중복 호출 방지)
const regionCache = {};

// 스탯 한국어
const STAT_NAMES = {
  hp: 'HP', attack: 'ATK', defense: 'DEF',
  'special-attack': 'SPA', 'special-defense': 'SPD', speed: 'SPD',
};

const STAT_CLASSES = {
  hp: 'stat-hp', attack: 'stat-atk', defense: 'stat-def',
  'special-attack': 'stat-spa', 'special-defense': 'stat-spd', speed: 'stat-spd2',
};

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const favBtn = document.getElementById('favBtn');
const favCountEl = document.getElementById('favCount');
const resultsDiv = document.getElementById('results');
const loadingDiv = document.getElementById('loading');
const loadingMoreDiv = document.getElementById('loadingMore');
const endOfListDiv = document.getElementById('endOfList');
const errorDiv = document.getElementById('error');

// --- 인피니티 스크롤 풀 ---
const BATCH_SIZE = 12;
const scrollPool = {
  names: [],     // 전체 셔플된 이름 목록
  cursor: 0,     // 다음 로드 시작 인덱스
  loading: false, // 현재 배치 로딩 중
  done: false,    // 풀 소진 여부
};

function resetPool() {
  scrollPool.names = [];
  scrollPool.cursor = 0;
  scrollPool.loading = false;
  scrollPool.done = false;
  endOfListDiv.classList.add('hidden');
}

function hasMore() {
  return scrollPool.cursor < scrollPool.names.length;
}

async function loadNextBatch() {
  if (scrollPool.loading || !hasMore()) return;
  scrollPool.loading = true;
  loadingMoreDiv.classList.remove('hidden');

  const batch = scrollPool.names.slice(scrollPool.cursor, scrollPool.cursor + BATCH_SIZE);
  scrollPool.cursor += batch.length;

  try {
    const pokemons = await Promise.all(
      batch.map(name => fetchPokemon(name).catch(() => null))
    );
    const valid = pokemons.filter(p => p && p.id < 10000);
    appendPokemons(valid);
  } catch { /* skip */ }

  scrollPool.loading = false;
  loadingMoreDiv.classList.add('hidden');

  if (!hasMore()) {
    scrollPool.done = true;
    endOfListDiv.classList.remove('hidden');
  }
}

function appendPokemons(pokemons) {
  pokemons.forEach(pokemon => {
    const card = createPokemonCard(pokemon);
    resultsDiv.appendChild(card);
  });
}

// 스크롤 감지
window.addEventListener('scroll', () => {
  if (scrollPool.done || scrollPool.loading || !hasMore()) return;
  const threshold = 400;
  const scrollBottom = window.innerHeight + window.scrollY;
  const docHeight = document.documentElement.scrollHeight;
  if (scrollBottom >= docHeight - threshold) {
    loadNextBatch();
  }
});

// --- 즐겨찾기 (localStorage) ---
function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem('pokemon_favorites') || '[]');
  } catch {
    return [];
  }
}

function saveFavorites(favs) {
  localStorage.setItem('pokemon_favorites', JSON.stringify(favs));
  updateFavCount();
}

function isFavorite(id) {
  return getFavorites().includes(id);
}

function toggleFavorite(id) {
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.push(id);
  }
  saveFavorites(favs);
  return idx < 0; // true = 추가됨, false = 제거됨
}

function updateFavCount() {
  const count = getFavorites().length;
  if (count > 0) {
    favCountEl.textContent = count;
    favCountEl.classList.remove('hidden');
  } else {
    favCountEl.classList.add('hidden');
  }
}

let showingFavorites = false;

async function showFavorites() {
  const favs = getFavorites();
  if (favs.length === 0) {
    showError('즐겨찾기한 포켓몬이 없습니다. 카드의 별 버튼을 눌러 추가해보세요!');
    return;
  }

  showingFavorites = true;
  favBtn.classList.add('fav-btn-active');
  showLoading();
  clearResults();

  try {
    const pokemons = await Promise.all(
      favs.map(id => fetchPokemon(id).catch(() => null))
    );
    const valid = pokemons.filter(Boolean);
    if (valid.length > 0) {
      displayPokemons(valid);
    } else {
      showError('즐겨찾기 포켓몬을 불러오는데 실패했습니다.');
    }
  } catch (err) {
    showError(`즐겨찾기를 불러오는 중 오류가 발생했습니다: ${err.message}`);
  }
}

// --- 필터 상태 ---
const activeFilter = {
  region: null,  // 선택된 지방 (1~9)
  type: null,    // 선택된 타입 ('fire', 'water', ...)
  special: null, // 'legendary' | 'mythical' | 'ultrabeast' | 'mega' | 'baby' | null
  color: null,   // 'red' | 'blue' | 'yellow' | ... | null
};

function clearActiveFilter() {
  activeFilter.region = null;
  activeFilter.type = null;
  activeFilter.special = null;
  activeFilter.color = null;
  document.querySelectorAll('.region-tag, .type-filter-tag, .special-filter-tag, .color-filter-tag')
    .forEach(t => t.classList.remove('tag-active'));
  updateActiveFiltersUI();
}

function updateActiveFiltersUI() {
  const el = document.getElementById('activeFilters');
  const parts = [];
  if (activeFilter.region) {
    parts.push(`<span class="active-filter-chip region-chip">${REGIONS[activeFilter.region].name} <button data-clear="region">&times;</button></span>`);
  }
  if (activeFilter.type) {
    parts.push(`<span class="active-filter-chip type-chip">${TYPE_KOREAN[activeFilter.type]} <button data-clear="type">&times;</button></span>`);
  }
  if (activeFilter.special) {
    const label = activeFilter.special === 'legendary' ? '전설' : activeFilter.special === 'mythical' ? '신화' : activeFilter.special === 'mega' ? '메가진화' : activeFilter.special === 'baby' ? '베이비' : activeFilter.special === 'gmax' ? '다이맥스' : activeFilter.special === 'zmove' ? 'Z기술' : '울트라비스트';
    parts.push(`<span class="active-filter-chip special-chip">${label} <button data-clear="special">&times;</button></span>`);
  }
  if (activeFilter.color) {
    parts.push(`<span class="active-filter-chip color-chip">${COLOR_KOREAN[activeFilter.color]} <button data-clear="color">&times;</button></span>`);
  }
  if (parts.length > 0) {
    el.innerHTML = parts.join('') + '<button class="clear-all-btn" data-clear="all">전체 해제</button>';
    el.classList.remove('hidden');
    el.querySelectorAll('button[data-clear]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const target = btn.dataset.clear;
        if (target === 'all') {
          clearActiveFilter();
          clearResults();
          resetPool();
        } else if (target === 'region') {
          activeFilter.region = null;
          document.querySelectorAll('.region-tag').forEach(t => t.classList.remove('tag-active'));
          updateActiveFiltersUI();
          applyFilters();
        } else if (target === 'type') {
          activeFilter.type = null;
          document.querySelectorAll('.type-filter-tag').forEach(t => t.classList.remove('tag-active'));
          updateActiveFiltersUI();
          applyFilters();
        } else if (target === 'special') {
          activeFilter.special = null;
          document.querySelectorAll('.special-filter-tag').forEach(t => t.classList.remove('tag-active'));
          updateActiveFiltersUI();
          applyFilters();
        } else if (target === 'color') {
          activeFilter.color = null;
          document.querySelectorAll('.color-filter-tag').forEach(t => t.classList.remove('tag-active'));
          updateActiveFiltersUI();
          applyFilters();
        }
      });
    });
  } else {
    el.innerHTML = '';
    el.classList.add('hidden');
  }
  updateFilterGroupBadges();
}

function updateFilterGroupBadges() {
  document.querySelectorAll('.filter-group').forEach(group => {
    group.classList.toggle('has-active', !!group.querySelector('.tag-active'));
  });
}

async function getRegionPokemonNames(regionId) {
  if (regionCache[regionId]) return regionCache[regionId];
  const res = await fetch(`${API_BASE}/generation/${regionId}`);
  if (!res.ok) throw new Error('Generation not found');
  const data = await res.json();
  const names = data.pokemon_species.map(s => s.name);
  regionCache[regionId] = names;
  return names;
}

async function applyFilters() {
  if (!activeFilter.region && !activeFilter.type && !activeFilter.special && !activeFilter.color) return;

  showingFavorites = false;
  favBtn.classList.remove('fav-btn-active');
  showLoading();
  clearResults();
  resetPool();

  try {
    let names = null;

    // 지방 필터
    if (activeFilter.region) {
      const regionNames = await getRegionPokemonNames(activeFilter.region);
      names = new Set(regionNames);
    }

    // 타입 필터
    if (activeFilter.type) {
      const res = await fetch(`${API_BASE}/type/${activeFilter.type}`);
      if (!res.ok) throw new Error('Type not found');
      const data = await res.json();
      const typeNames = data.pokemon.map(p => p.pokemon.name);

      if (names) {
        names = new Set(typeNames.filter(n => names.has(n)));
      } else {
        names = new Set(typeNames);
      }
    }

    // 색깔 필터
    if (activeFilter.color) {
      const res = await fetch(`${API_BASE}/pokemon-color/${activeFilter.color}`);
      if (!res.ok) throw new Error('Color not found');
      const data = await res.json();
      const colorNames = data.pokemon_species.map(s => s.name);
      if (names) {
        names = new Set(colorNames.filter(n => names.has(n)));
      } else {
        names = new Set(colorNames);
      }
    }

    // 전설/신화/메가 필터
    if (activeFilter.special) {
      const specialNames = activeFilter.special === 'legendary' ? LEGENDARY_POKEMON
      : activeFilter.special === 'mythical' ? MYTHICAL_POKEMON
      : activeFilter.special === 'mega' ? MEGA_POKEMON
      : activeFilter.special === 'baby' ? BABY_POKEMON
      : activeFilter.special === 'gmax' ? GMAX_POKEMON
      : activeFilter.special === 'zmove' ? ZMOVE_POKEMON
      : ULTRA_BEAST_POKEMON;
      if (names) {
        names = new Set(specialNames.filter(n => names.has(n)));
      } else {
        names = new Set(specialNames);
      }
    }

    const shuffled = shuffleArray([...names]);
    scrollPool.names = shuffled;

    if (shuffled.length === 0) {
      showError('조건에 맞는 포켓몬이 없습니다.');
      return;
    }

    const firstBatch = shuffled.slice(0, BATCH_SIZE);
    scrollPool.cursor = firstBatch.length;

    const pokemons = await Promise.all(
      firstBatch.map(name => fetchPokemon(name).catch(() => null))
    );
    const valid = pokemons.filter(p => p && p.id < 10000);

    hideLoading();
    if (valid.length > 0) {
      appendPokemons(valid);
    } else {
      showError('포켓몬을 불러오는데 실패했습니다.');
    }

    if (!hasMore()) {
      scrollPool.done = true;
      endOfListDiv.classList.remove('hidden');
    }
  } catch (err) {
    showError(`필터 검색 중 오류가 발생했습니다: ${err.message}`);
  }
}

// 초기 카운트
updateFavCount();

// Event Listeners
searchBtn.addEventListener('click', () => {
  showingFavorites = false;
  favBtn.classList.remove('fav-btn-active');
  clearActiveFilter();
  handleSearch();
});
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    showingFavorites = false;
    favBtn.classList.remove('fav-btn-active');
    clearActiveFilter();
    handleSearch();
  }
});

favBtn.addEventListener('click', () => {
  if (showingFavorites) {
    showingFavorites = false;
    favBtn.classList.remove('fav-btn-active');
    clearResults();
    return;
  }
  clearActiveFilter();
  showFavorites();
});

// 지방 태그 클릭
document.querySelectorAll('.region-tag').forEach(tag => {
  tag.addEventListener('click', () => {
    showingFavorites = false;
    favBtn.classList.remove('fav-btn-active');
    const regionId = Number(tag.dataset.region);
    if (activeFilter.region === regionId) {
      activeFilter.region = null;
      tag.classList.remove('tag-active');
    } else {
      activeFilter.region = regionId;
      document.querySelectorAll('.region-tag').forEach(t => t.classList.remove('tag-active'));
      tag.classList.add('tag-active');
    }
    updateActiveFiltersUI();
    if (activeFilter.region || activeFilter.type || activeFilter.special || activeFilter.color) {
      applyFilters();
    } else {
      clearResults();
      resetPool();
    }
  });
});

// 타입 태그 클릭
document.querySelectorAll('.type-filter-tag').forEach(tag => {
  tag.addEventListener('click', () => {
    showingFavorites = false;
    favBtn.classList.remove('fav-btn-active');
    const type = tag.dataset.type;
    if (activeFilter.type === type) {
      activeFilter.type = null;
      tag.classList.remove('tag-active');
    } else {
      activeFilter.type = type;
      document.querySelectorAll('.type-filter-tag').forEach(t => t.classList.remove('tag-active'));
      tag.classList.add('tag-active');
    }
    updateActiveFiltersUI();
    if (activeFilter.region || activeFilter.type || activeFilter.special || activeFilter.color) {
      applyFilters();
    } else {
      clearResults();
      resetPool();
    }
  });
});

// 전설/신화 태그 클릭
document.querySelectorAll('.special-filter-tag').forEach(tag => {
  tag.addEventListener('click', () => {
    showingFavorites = false;
    favBtn.classList.remove('fav-btn-active');
    const special = tag.dataset.special;
    if (activeFilter.special === special) {
      activeFilter.special = null;
      tag.classList.remove('tag-active');
    } else {
      activeFilter.special = special;
      document.querySelectorAll('.special-filter-tag').forEach(t => t.classList.remove('tag-active'));
      tag.classList.add('tag-active');
    }
    updateActiveFiltersUI();
    if (activeFilter.region || activeFilter.type || activeFilter.special || activeFilter.color) {
      applyFilters();
    } else {
      clearResults();
      resetPool();
    }
  });
});

// 색깔 태그 클릭
document.querySelectorAll('.color-filter-tag').forEach(tag => {
  tag.addEventListener('click', () => {
    showingFavorites = false;
    favBtn.classList.remove('fav-btn-active');
    const color = tag.dataset.color;
    if (activeFilter.color === color) {
      activeFilter.color = null;
      tag.classList.remove('tag-active');
    } else {
      activeFilter.color = color;
      document.querySelectorAll('.color-filter-tag').forEach(t => t.classList.remove('tag-active'));
      tag.classList.add('tag-active');
    }
    updateActiveFiltersUI();
    if (activeFilter.region || activeFilter.type || activeFilter.special || activeFilter.color) {
      applyFilters();
    } else {
      clearResults();
      resetPool();
    }
  });
});

async function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return;

  showLoading();
  clearResults();
  resetPool();

  try {
    // 한국어 이름인지 확인
    if (KOREAN_TO_ENGLISH[query]) {
      const pokemon = await fetchPokemon(KOREAN_TO_ENGLISH[query]);
      if (pokemon) {
        hideLoading();
        appendPokemons([pokemon]);
        return;
      }
    }

    // 영어 이름이나 번호로 직접 검색
    const pokemon = await fetchPokemon(query);
    if (pokemon) {
      hideLoading();
      appendPokemons([pokemon]);
      return;
    }
  } catch {
    // 직접 검색 실패 시 타입으로 검색 시도
    try {
      const typeMap = {};
      for (const [eng, kor] of Object.entries(TYPE_KOREAN)) {
        typeMap[kor] = eng;
        typeMap[eng] = eng;
      }

      if (typeMap[query]) {
        activeFilter.type = typeMap[query];
        document.querySelectorAll('.type-filter-tag').forEach(t => {
          t.classList.toggle('tag-active', t.dataset.type === activeFilter.type);
        });
        updateActiveFiltersUI();
        await applyFilters();
        return;
      }

      // 한국어 이름 매핑에서 부분 매칭
      const partialMatches = Object.entries(KOREAN_TO_ENGLISH)
        .filter(([kor]) => kor.includes(query))
        .map(([, eng]) => eng);

      if (partialMatches.length > 0) {
        // 부분 매칭도 풀 기반
        scrollPool.names = [...new Set(partialMatches)];

        const firstBatch = scrollPool.names.slice(0, BATCH_SIZE);
        scrollPool.cursor = firstBatch.length;

        const pokemons = await Promise.all(
          firstBatch.map(name => fetchPokemon(name).catch(() => null))
        );
        const valid = pokemons.filter(Boolean);

        hideLoading();
        if (valid.length > 0) {
          appendPokemons(valid);
          if (!hasMore()) {
            scrollPool.done = true;
          }
          return;
        }
      }

      showError(`"${query}"에 해당하는 포켓몬을 찾을 수 없습니다. 영어 이름, 한국어 이름, 번호, 또는 타입으로 검색해보세요.`);
    } catch (err) {
      showError(`검색 중 오류가 발생했습니다: ${err.message}`);
    }
  }
}

async function fetchPokemon(nameOrId) {
  const res = await fetch(`${API_BASE}/pokemon/${nameOrId}`);
  if (!res.ok) throw new Error(`Pokemon not found: ${nameOrId}`);
  const data = await res.json();

  // 설명 가져오기
  let description = '';
  let koreanName = '';
  let genera = '';
  let evolutionChainUrl = '';
  let isLegendary = false;
  let isMythical = false;
  let varieties = [];
  let isBaby = false;
  let habitat = null;
  let genderRate = null;
  try {
    const specRes = await fetch(data.species.url);
    if (specRes.ok) {
      const specData = await specRes.json();

      // 한국어 설명 찾기
      const koEntry = specData.flavor_text_entries.find(
        e => e.language.name === 'ko'
      );
      const enEntry = specData.flavor_text_entries.find(
        e => e.language.name === 'en'
      );
      description = koEntry
        ? koEntry.flavor_text.replace(/\n|\f/g, ' ')
        : enEntry
          ? enEntry.flavor_text.replace(/\n|\f/g, ' ')
          : '';

      // 한국어 이름
      const koName = specData.names.find(n => n.language.name === 'ko');
      koreanName = koName ? koName.name : '';

      // 분류
      const koGenus = specData.genera.find(g => g.language.name === 'ko');
      const enGenus = specData.genera.find(g => g.language.name === 'en');
      genera = koGenus ? koGenus.genus : enGenus ? enGenus.genus : '';

      // 진화 체인 URL
      if (specData.evolution_chain) {
        evolutionChainUrl = specData.evolution_chain.url;
      }

      isLegendary = specData.is_legendary;
      isMythical = specData.is_mythical;
      varieties = specData.varieties || [];
      isBaby = specData.is_baby || false;
      habitat = specData.habitat ? (HABITAT_KOREAN[specData.habitat.name] || specData.habitat.name) : null;
      genderRate = specData.gender_rate;
    }
  } catch {
    // species 정보를 가져오지 못해도 기본 정보는 표시
  }

  return { ...data, description, koreanName, genera, evolutionChainUrl, isLegendary, isMythical, varieties, isBaby, habitat, genderRate };
}

function displayPokemons(pokemons) {
  hideLoading();
  clearResults();
  resetPool();

  pokemons.forEach(pokemon => {
    const card = createPokemonCard(pokemon);
    resultsDiv.appendChild(card);
  });
}

function createPokemonCard(pokemon) {
  const mainType = pokemon.types[0].type.name;
  const card = document.createElement('div');
  card.className = `pokemon-card bg-${mainType}`;

  const imgUrl = pokemon.sprites.other['official-artwork'].front_default
    || pokemon.sprites.front_default;

  const typeBadges = pokemon.types
    .map(t => `<span class="type-badge type-${t.type.name}">${TYPE_KOREAN[t.type.name] || t.type.name}</span>`)
    .join('');

  const stats = pokemon.stats.map(s => {
    const pct = Math.min((s.base_stat / 255) * 100, 100);
    const name = STAT_NAMES[s.stat.name] || s.stat.name;
    const cls = STAT_CLASSES[s.stat.name] || 'stat-hp';
    return `
      <div class="stat-row">
        <span class="stat-name">${name}</span>
        <div class="stat-bar-bg">
          <div class="stat-bar ${cls}" style="width: ${pct}%"></div>
        </div>
        <span class="stat-value">${s.base_stat}</span>
      </div>
    `;
  }).join('');

  const fav = isFavorite(pokemon.id);

  card.innerHTML = `
    <div class="card-image">
      <button class="card-fav-btn ${fav ? 'is-fav' : ''}" data-id="${pokemon.id}" title="즐겨찾기">&#9733;</button>
      <span class="card-number">#${String(pokemon.id).padStart(3, '0')}</span>
      <img src="${imgUrl}" alt="${pokemon.name}" loading="lazy">
    </div>
    <div class="card-body">
      <h2>${pokemon.koreanName || pokemon.name}</h2>
      <div class="sub-name">${pokemon.name} ${pokemon.genera ? '- ' + pokemon.genera : ''}</div>
      <div class="type-badges">${typeBadges}</div>
      <div class="stats-bar">${stats}</div>
      ${pokemon.description ? `<div class="card-description">${pokemon.description}</div>` : ''}
      <div class="card-info">
        <span>키: ${(pokemon.height / 10).toFixed(1)}m</span>
        <span>몸무게: ${(pokemon.weight / 10).toFixed(1)}kg</span>
      </div>
    </div>
  `;

  // 별 버튼 클릭
  const favBtnEl = card.querySelector('.card-fav-btn');
  favBtnEl.addEventListener('click', (e) => {
    e.stopPropagation();
    const added = toggleFavorite(pokemon.id);
    favBtnEl.classList.toggle('is-fav', added);
    // 즐겨찾기 보기 중 제거하면 카드 사라짐
    if (showingFavorites && !added) {
      card.style.transition = 'opacity 0.3s, transform 0.3s';
      card.style.opacity = '0';
      card.style.transform = 'scale(0.8)';
      setTimeout(() => {
        card.remove();
        if (resultsDiv.children.length === 0) {
          showError('즐겨찾기한 포켓몬이 없습니다. 카드의 별 버튼을 눌러 추가해보세요!');
        }
      }, 300);
    }
  });

  card.addEventListener('click', () => showModal(pokemon));
  return card;
}

function getTypeMatchups(pokemonTypes) {
  const typeNames = pokemonTypes.map(t => t.type.name);
  const groups = {};
  TYPES_ORDER.forEach(atk => {
    const mult = typeNames.reduce((acc, def) => acc * (TYPE_CHART[atk]?.[def] ?? 1), 1);
    if (mult !== 1) {
      if (!groups[mult]) groups[mult] = [];
      groups[mult].push(atk);
    }
  });
  return groups;
}

function buildZMoveHtml(pokemonName) {
  const z = ZMOVE_DATA[pokemonName];
  if (!z) return '';
  const typeKo = TYPE_KOREAN[z.type] || z.type;
  return `
    <div class="modal-zmove zmove-type-${z.type}">
      <div class="zmove-glyph">Z</div>
      <div class="zmove-header">
        <span class="zmove-icon">⚡</span>
        <div class="zmove-title">
          <div class="zmove-label">전용 Z기술</div>
          <div class="zmove-name">${z.name}</div>
          <div class="zmove-en">${z.en}</div>
        </div>
      </div>
      <div class="zmove-meta">
        <div class="zmove-meta-item">
          <span class="meta-label">타입</span>
          <span class="meta-value type-pill bg-${z.type}">${typeKo}</span>
        </div>
        <div class="zmove-meta-item">
          <span class="meta-label">위력</span>
          <span class="meta-value">${z.power}</span>
        </div>
        <div class="zmove-meta-item">
          <span class="meta-label">Z크리스탈</span>
          <span class="meta-value">${z.crystal}</span>
        </div>
      </div>
      <div class="zmove-desc">${z.desc}</div>
    </div>
  `;
}

function buildMatchupHtml(pokemonTypes) {
  const matchups = getTypeMatchups(pokemonTypes);
  const rows = [
    { mult: 4,    label: '×4',  cls: 'mu-4' },
    { mult: 2,    label: '×2',  cls: 'mu-2' },
    { mult: 0.5,  label: '×½',  cls: 'mu-half' },
    { mult: 0.25, label: '×¼',  cls: 'mu-quarter' },
    { mult: 0,    label: '×0',  cls: 'mu-0' },
  ].filter(r => matchups[r.mult]?.length);

  if (!rows.length) return '';

  return `<div class="modal-matchups">
    <h3>타입 상성</h3>
    ${rows.map(r => `
      <div class="matchup-row">
        <span class="matchup-label ${r.cls}">${r.label}</span>
        <div class="matchup-types">
          ${matchups[r.mult].map(t => `<span class="type-badge type-${t}">${TYPE_KOREAN[t]}</span>`).join('')}
        </div>
      </div>`).join('')}
  </div>`;
}

function showModal(pokemon) {
  const existing = document.querySelector('.modal-overlay');
  if (existing) existing.remove();

  const mainType = pokemon.types[0].type.name;
  const imgUrl = pokemon.sprites.other['official-artwork'].front_default
    || pokemon.sprites.front_default;
  const gifUrl = pokemon.sprites.versions?.['generation-v']?.['black-white']?.animated?.front_default || null;
  const cryUrl = pokemon.cries?.latest || pokemon.cries?.legacy || null;

  const typeBadges = pokemon.types
    .map(t => `<span class="type-badge type-${t.type.name}">${TYPE_KOREAN[t.type.name] || t.type.name}</span>`)
    .join('');

  const stats = pokemon.stats.map(s => {
    const pct = Math.min((s.base_stat / 255) * 100, 100);
    const name = STAT_NAMES[s.stat.name] || s.stat.name;
    const cls = STAT_CLASSES[s.stat.name] || 'stat-hp';
    return `
      <div class="stat-row">
        <span class="stat-name">${name}</span>
        <div class="stat-bar-bg">
          <div class="stat-bar ${cls}" style="width: ${pct}%"></div>
        </div>
        <span class="stat-value">${s.base_stat}</span>
      </div>
    `;
  }).join('');

  const abilities = pokemon.abilities
    .map(a => `<span class="ability-tag">${a.ability.name.replace('-', ' ')}${a.is_hidden ? ' (숨겨진)' : ''}</span>`)
    .join('');

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  const modalFav = isFavorite(pokemon.id);

  overlay.innerHTML = `
    <div class="modal-content bg-${mainType}">
      <button class="modal-fav-btn ${modalFav ? 'is-fav' : ''}" data-id="${pokemon.id}" title="즐겨찾기">&#9733;</button>
      <button class="modal-close">&times;</button>
      <div class="modal-image">
        <img src="${imgUrl}" alt="${pokemon.name}">
      </div>
      ${gifUrl ? `<div class="modal-gif-row"><img class="modal-gif" src="${gifUrl}" alt="${pokemon.name} 애니메이션"></div>` : ''}
      <div class="modal-name-row">
        <h2>${pokemon.koreanName || pokemon.name}</h2>
        ${cryUrl ? `<button class="cry-btn" title="울음소리 재생">🔊</button>` : ''}
        ${pokemon.koreanName ? `<a class="namuwiki-btn" href="${getNamuwikiUrl(pokemon.koreanName)}" target="_blank" rel="noopener noreferrer" title="나무위키에서 보기">나무위키</a>` : ''}
      </div>
      <div class="modal-sub-name">${pokemon.name} ${pokemon.genera ? '- ' + pokemon.genera : ''}</div>
      <div class="modal-types">${typeBadges}</div>
      <div class="modal-badges">
        ${pokemon.isBaby ? '<div class="modal-special-tag tag-baby">베이비 포켓몬</div>' : ''}
        ${pokemon.isMythical ? '<div class="modal-special-tag tag-mythical">신화 포켓몬</div>' : ''}
        ${pokemon.isLegendary ? '<div class="modal-special-tag tag-legendary">전설 포켓몬</div>' : ''}
        ${ULTRA_BEAST_POKEMON.includes(pokemon.name) ? '<div class="modal-special-tag tag-ultrabeast">울트라비스트</div>' : ''}
        ${MEGA_POKEMON.includes(pokemon.name) ? '<div class="modal-special-tag tag-mega">메가진화 가능</div>' : ''}
        ${GMAX_POKEMON.includes(pokemon.name) ? '<div class="modal-special-tag tag-gmax">거다이맥스 가능</div>' : ''}
      </div>
      ${buildZMoveHtml(pokemon.name)}
      <div class="modal-info-grid">
        <div class="modal-info-item">
          <div class="label">도감번호</div>
          <div class="value">#${String(pokemon.id).padStart(3, '0')}</div>
        </div>
        <div class="modal-info-item">
          <div class="label">키</div>
          <div class="value">${(pokemon.height / 10).toFixed(1)}m</div>
        </div>
        <div class="modal-info-item">
          <div class="label">몸무게</div>
          <div class="value">${(pokemon.weight / 10).toFixed(1)}kg</div>
        </div>
        <div class="modal-info-item">
          <div class="label">기초 경험치</div>
          <div class="value">${pokemon.base_experience || '?'}</div>
        </div>
        ${pokemon.habitat ? `<div class="modal-info-item"><div class="label">서식지</div><div class="value">${pokemon.habitat}</div></div>` : ''}
        ${pokemon.genderRate !== null ? `<div class="modal-info-item"><div class="label">성별</div><div class="value">${getGenderText(pokemon.genderRate)}</div></div>` : ''}
      </div>
      ${pokemon.description ? `<div class="modal-description">${pokemon.description}</div>` : ''}
      <div class="modal-stats">
        <h3>능력치</h3>
        ${stats}
      </div>
      <div class="modal-abilities">
        <h3>특성</h3>
        ${abilities}
      </div>
      ${buildMatchupHtml(pokemon.types)}
      <div class="modal-evolution" id="modalEvolution">
        <h3>진화 계통</h3>
        <div class="evo-loading">진화 정보를 불러오는 중...</div>
      </div>
      <div class="modal-regional-forms" id="modalAlternateForms">
        <div class="evo-loading">폼 정보를 불러오는 중...</div>
      </div>
    </div>
  `;

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });

  overlay.querySelector('.modal-close').addEventListener('click', () => overlay.remove());

  // 울음소리 버튼
  const cryBtnEl = overlay.querySelector('.cry-btn');
  if (cryBtnEl && cryUrl) {
    cryBtnEl.addEventListener('click', (e) => {
      e.stopPropagation();
      new Audio(cryUrl).play().catch(() => {});
    });
  }

  // 모달 즐겨찾기 버튼
  const modalFavBtnEl = overlay.querySelector('.modal-fav-btn');
  modalFavBtnEl.addEventListener('click', (e) => {
    e.stopPropagation();
    const added = toggleFavorite(pokemon.id);
    modalFavBtnEl.classList.toggle('is-fav', added);
    // 카드 목록의 별 상태도 동기화
    const cardBtn = resultsDiv.querySelector(`.card-fav-btn[data-id="${pokemon.id}"]`);
    if (cardBtn) cardBtn.classList.toggle('is-fav', added);
  });

  document.addEventListener('keydown', function handler(e) {
    if (e.key === 'Escape') {
      overlay.remove();
      document.removeEventListener('keydown', handler);
    }
  });

  document.body.appendChild(overlay);

  // 진화 계통도 비동기 로드
  if (pokemon.evolutionChainUrl) {
    loadEvolutionChain(pokemon.evolutionChainUrl, pokemon.name);
  } else {
    const evoDiv = document.getElementById('modalEvolution');
    if (evoDiv) evoDiv.innerHTML = '<h3>진화 계통</h3><p class="evo-none">진화 정보가 없습니다.</p>';
  }

  // 다른 폼 비동기 로드
  loadAlternateForms(pokemon);
}

// 진화 트리거 한국어 변환
const EVOLUTION_TRIGGERS = {
  'level-up': '레벨업',
  'trade': '통신교환',
  'use-item': '도구 사용',
  'shed': '탈피',
  'other': '특수조건',
};

// 다른 폼 섹션에 포함할 패턴
const NOTABLE_FORM_PATTERNS = ['-mega', '-gmax', '-alola', '-galar', '-hisui', '-paldea', '-primal'];

function getFormLabel(name) {
  if (name.includes('-mega-x')) return '메가 폼 X';
  if (name.includes('-mega-y')) return '메가 폼 Y';
  if (name.includes('-mega')) return '메가 폼';
  if (name.includes('-gmax')) return '거다이맥스';
  if (name.includes('-alola')) return '알로라 폼';
  if (name.includes('-galar')) return '가라르 폼';
  if (name.includes('-hisui')) return '히스이 폼';
  if (name.includes('-paldea')) return '팔데아 폼';
  if (name.includes('-primal')) return '원시회귀';
  return '다른 폼';
}

function getNamuwikiUrl(koreanName) {
  const suffix = NAMUWIKI_SUFFIX_SET.has(koreanName) ? '(포켓몬스터)' : '';
  return `https://namu.wiki/w/${encodeURIComponent(koreanName + suffix)}`;
}

// 자동 생성 (scripts/build-namuwiki-suffix.js) — 나무위키 '(포켓몬스터)' suffix 필요 목록
const NAMUWIKI_SUFFIX_SET = new Set([
  '구구',
  '피죤',
  '아보',
  '고지',
  '삐삐',
  '픽시',
  '푸린',
  '라플레시아',
  '윈디',
  '코일',
  '두두',
  '쥬쥬',
  '팬텀',
  '슬리퍼',
  '크랩',
  '킹크랩',
  '나시',
  '럭키',
  '콘치',
  '에레브',
  '마그마',
  '부스터',
  '폴리곤',
  '투구',
  '썬더',
  '파이어',
  '뮤',
  '랜턴',
  '삐',
  '우파',
  '블루',
  '그랑블루',
  '헬가',
  '코코리',
  '카포에라',
  '발바로',
  '썬더볼트',
  '로젤리아',
  '미꾸리',
  '마자',
  '듀란',
  '물거미',
  '우르',
  '미니브',
]);

// 진화 아이템 한국어 (주요 아이템)
const EVOLUTION_ITEMS = {
  'fire-stone': '불꽃의돌', 'water-stone': '물의돌', 'thunder-stone': '천둥의돌',
  'leaf-stone': '리프의돌', 'moon-stone': '달의돌', 'sun-stone': '태양의돌',
  'shiny-stone': '빛의돌', 'dusk-stone': '어둠의돌', 'dawn-stone': '각성의돌',
  'ice-stone': '얼음의돌', 'oval-stone': '타원형돌',
  'kings-rock': '왕의징표석', 'metal-coat': '금속코트', 'dragon-scale': '용의비늘',
  'upgrade': '업그레이드', 'dubious-disc': '괴상한패치', 'protector': '프로텍터',
  'electirizer': '에레키부스터', 'magmarizer': '마그마부스터',
  'reaper-cloth': '영계의천', 'prism-scale': '깨끗한비늘',
  'razor-claw': '예리한손톱', 'razor-fang': '예리한이빨',
};

async function fetchEvolutionChain(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Evolution chain not found');
    const data = await res.json();
    return parseEvolutionChain(data.chain);
  } catch {
    return null;
  }
}

function parseEvolutionChain(chain) {
  // 각 단계를 stages 배열로 변환
  // stages[0] = [{name, trigger}], stages[1] = [{name, trigger}, ...], ...
  const stages = [];

  function walk(node, depth) {
    if (!stages[depth]) stages[depth] = [];

    const triggerInfo = getEvolutionTrigger(node.evolution_details);

    stages[depth].push({
      name: node.species.name,
      speciesUrl: node.species.url,
      trigger: triggerInfo,
    });

    if (node.evolves_to && node.evolves_to.length > 0) {
      for (const next of node.evolves_to) {
        walk(next, depth + 1);
      }
    }
  }

  walk(chain, 0);
  return stages;
}

function getEvolutionTrigger(details) {
  if (!details || details.length === 0) return null;
  const d = details[0];
  const parts = [];

  const triggerName = d.trigger ? (EVOLUTION_TRIGGERS[d.trigger.name] || d.trigger.name) : '';
  if (triggerName) parts.push(triggerName);

  if (d.min_level) parts.push(`Lv.${d.min_level}`);
  if (d.item) {
    const itemName = EVOLUTION_ITEMS[d.item.name] || d.item.name.replace(/-/g, ' ');
    parts.push(itemName);
  }
  if (d.min_happiness) parts.push(`친밀도 ${d.min_happiness}+`);
  if (d.time_of_day) parts.push(d.time_of_day === 'day' ? '낮' : '밤');
  if (d.known_move_type) parts.push(`${TYPE_KOREAN[d.known_move_type.name] || d.known_move_type.name}타입 기술`);
  if (d.held_item) {
    const heldName = EVOLUTION_ITEMS[d.held_item.name] || d.held_item.name.replace(/-/g, ' ');
    parts.push(`${heldName} 지참`);
  }

  return parts.length > 0 ? parts.join(' / ') : null;
}

async function buildEvolutionHTML(stages, currentPokemonName) {
  // 각 포켓몬의 이미지와 한국어 이름을 가져오기
  const allNames = stages.flat().map(s => s.name);
  const pokemonDataMap = {};

  await Promise.all(allNames.map(async (name) => {
    try {
      const res = await fetch(`${API_BASE}/pokemon/${name}`);
      if (!res.ok) return;
      const data = await res.json();
      const imgUrl = data.sprites.other['official-artwork'].front_default
        || data.sprites.front_default;

      // 한국어 이름 가져오기
      let koName = '';
      try {
        const specRes = await fetch(data.species.url);
        if (specRes.ok) {
          const specData = await specRes.json();
          const ko = specData.names.find(n => n.language.name === 'ko');
          koName = ko ? ko.name : '';
        }
      } catch { /* skip */ }

      pokemonDataMap[name] = { imgUrl, koName, id: data.id };
    } catch { /* skip */ }
  }));

  let html = '<div class="evo-chain">';

  for (let i = 0; i < stages.length; i++) {
    const stage = stages[i];

    if (i > 0) {
      html += '<div class="evo-arrows">';
      for (const pokemon of stage) {
        const trigger = pokemon.trigger || '';
        html += `<div class="evo-arrow-item">
          <div class="evo-arrow-line"></div>
          <span class="evo-trigger">${trigger}</span>
        </div>`;
      }
      html += '</div>';
    }

    html += '<div class="evo-stage">';
    for (const pokemon of stage) {
      const data = pokemonDataMap[pokemon.name];
      if (!data) continue;
      const isCurrent = pokemon.name === currentPokemonName;
      html += `
        <div class="evo-pokemon ${isCurrent ? 'evo-current' : ''}" data-name="${pokemon.name}">
          <img src="${data.imgUrl}" alt="${pokemon.name}" loading="lazy">
          <span class="evo-name">${data.koName || pokemon.name}</span>
          <span class="evo-number">#${String(data.id).padStart(3, '0')}</span>
        </div>
      `;
    }
    html += '</div>';
  }

  html += '</div>';
  return html;
}

async function loadEvolutionChain(url, currentName) {
  const evoDiv = document.getElementById('modalEvolution');
  if (!evoDiv) return;

  try {
    const stages = await fetchEvolutionChain(url);
    if (!stages || stages.length <= 1) {
      evoDiv.innerHTML = '<h3>진화 계통</h3><p class="evo-none">진화하지 않는 포켓몬입니다.</p>';
      return;
    }

    const html = await buildEvolutionHTML(stages, currentName);
    evoDiv.innerHTML = `<h3>진화 계통</h3>${html}`;

    // 진화 계통 내 포켓몬 클릭 시 해당 포켓몬 모달 열기
    evoDiv.querySelectorAll('.evo-pokemon').forEach(el => {
      el.addEventListener('click', async (e) => {
        e.stopPropagation();
        const name = el.dataset.name;
        if (name === currentName) return;
        try {
          const pokemon = await fetchPokemon(name);
          if (pokemon) showModal(pokemon);
        } catch { /* skip */ }
      });
    });
  } catch {
    evoDiv.innerHTML = '<h3>진화 계통</h3><p class="evo-none">진화 정보를 불러올 수 없습니다.</p>';
  }
}

async function loadAlternateForms(pokemon) {
  const container = document.getElementById('modalAlternateForms');
  if (!container) return;

  const relevantVarieties = (pokemon.varieties || []).filter(v =>
    v.is_default || NOTABLE_FORM_PATTERNS.some(p => v.pokemon.name.includes(p))
  );

  if (relevantVarieties.length < 2) {
    container.remove();
    return;
  }

  try {
    const formsData = await Promise.all(
      relevantVarieties.map(async v => {
        try {
          const [pokeRes, formRes] = await Promise.all([
            fetch(`${API_BASE}/pokemon/${v.pokemon.name}`),
            fetch(`${API_BASE}/pokemon-form/${v.pokemon.name}`),
          ]);
          if (!pokeRes.ok) throw new Error(`HTTP ${pokeRes.status}`);
          const pokeData = await pokeRes.json();

          const imgUrl = pokeData.sprites.other['official-artwork'].front_default || pokeData.sprites.front_default;
          const typeBadges = pokeData.types
            .map(t => `<span class="type-badge type-${t.type.name}">${TYPE_KOREAN[t.type.name] || t.type.name}</span>`)
            .join('');

          let label = v.is_default ? '원래 폼' : getFormLabel(v.pokemon.name);
          if (formRes.ok) {
            const formData = await formRes.json();
            const koName = formData.form_names.find(n => n.language.name === 'ko');
            if (koName?.name) label = koName.name;
          }

          return { name: v.pokemon.name, imgUrl, typeBadges, label };
        } catch {
          return null;
        }
      })
    );

    const valid = formsData.filter(Boolean);
    if (valid.length < 2) {
      container.remove();
      return;
    }

    const formsHtml = valid.map(f => `
      <div class="regional-form-item ${f.name === pokemon.name ? 'regional-current' : ''}" data-name="${f.name}">
        <img src="${f.imgUrl}" alt="${f.label}" loading="lazy">
        <span class="regional-label">${f.label}</span>
        <div class="regional-types">${f.typeBadges}</div>
      </div>
    `).join('');

    container.innerHTML = `<h3>다른 폼</h3><div class="regional-forms-list">${formsHtml}</div>`;

    container.querySelectorAll('.regional-form-item:not(.regional-current)').forEach(el => {
      el.addEventListener('click', async () => {
        try {
          const p = await fetchPokemon(el.dataset.name);
          if (p) showModal(p);
        } catch { /* skip */ }
      });
    });
  } catch {
    container.remove();
  }
}

function showLoading() {
  loadingDiv.classList.remove('hidden');
  errorDiv.classList.add('hidden');
}

function hideLoading() {
  loadingDiv.classList.add('hidden');
}

function clearResults() {
  resultsDiv.innerHTML = '';
  errorDiv.classList.add('hidden');
  loadingMoreDiv.classList.add('hidden');
  endOfListDiv.classList.add('hidden');
}

function showError(msg) {
  hideLoading();
  errorDiv.textContent = msg;
  errorDiv.classList.remove('hidden');
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ===================== Quiz Mode =====================
const QUIZ_TOTAL = 10;

function playCorrectJingle() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    function note(freq, startSec, durSec, vol = 0.22, type = 'triangle') {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.connect(env);
      env.connect(ctx.destination);
      osc.type = type;
      osc.frequency.value = freq;
      env.gain.setValueAtTime(0, now + startSec);
      env.gain.linearRampToValueAtTime(vol, now + startSec + 0.015);
      env.gain.exponentialRampToValueAtTime(0.001, now + startSec + durSec);
      osc.start(now + startSec);
      osc.stop(now + startSec + durSec + 0.05);
    }

    // C장조 아르페지오 → 마지막 화음 (C5-E5-G5-C6)
    note(523.25, 0.00, 0.13);          // C5
    note(659.25, 0.11, 0.13);          // E5
    note(783.99, 0.22, 0.13);          // G5
    note(1046.5, 0.33, 0.60);          // C6 (길게 유지)
    note(523.25, 0.33, 0.60, 0.10);    // C5 (화음)
    note(659.25, 0.33, 0.60, 0.10);    // E5 (화음)
    note(783.99, 0.33, 0.60, 0.10);    // G5 (화음)
  } catch { /* 오디오 미지원 환경 무시 */ }
}
const ALL_KOREAN_NAMES = Object.keys(KOREAN_TO_ENGLISH);

const quizState = {
  pool: [],       // 10 Korean names for this round
  index: 0,       // current question index (0-based)
  score: 0,
  answering: false,
};

function openQuiz() {
  document.getElementById('quizOverlay').classList.remove('hidden');
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('quizQuestion').classList.remove('hidden');
  quizState.pool = shuffleArray(ALL_KOREAN_NAMES).slice(0, QUIZ_TOTAL);
  quizState.index = 0;
  quizState.score = 0;
  quizState.answering = false;
  loadQuizQuestion();
}

function closeQuiz() {
  document.getElementById('quizOverlay').classList.add('hidden');
}

async function loadQuizQuestion() {
  const korName = quizState.pool[quizState.index];
  const engName = KOREAN_TO_ENGLISH[korName];

  document.getElementById('quizProgress').textContent = `${quizState.index + 1} / ${QUIZ_TOTAL}`;
  document.getElementById('quizScore').textContent = `${quizState.score}점`;

  const img = document.getElementById('quizImg');
  img.src = '';
  img.className = 'quiz-pokemon-img silhouette';
  document.getElementById('quizHints').innerHTML = '';
  document.getElementById('quizOptions').innerHTML = '<p class="quiz-loading">불러오는 중...</p>';
  document.getElementById('quizFeedback').classList.add('hidden');
  quizState.answering = false;

  try {
    const pokemon = await fetchPokemon(engName);
    if (!pokemon) throw new Error('fetch failed');

    const artwork = pokemon.sprites?.other?.['official-artwork']?.front_default
      || pokemon.sprites?.front_default;
    if (artwork) img.src = artwork;

    const typeBadges = pokemon.types
      .map(t => `<span class="type-badge type-${t.type.name}">${TYPE_KOREAN[t.type.name] || t.type.name}</span>`)
      .join('');

    const extraHints = [];
    if (pokemon.genera) extraHints.push(`<span class="quiz-genera">${pokemon.genera}</span>`);
    if (pokemon.habitat) extraHints.push(`<span class="quiz-habitat">서식지: ${pokemon.habitat}</span>`);

    document.getElementById('quizHints').innerHTML = `
      <div class="quiz-types">${typeBadges}</div>
      ${extraHints.length ? `<div class="quiz-extra-hints">${extraHints.join('')}</div>` : ''}
    `;

    const wrongOptions = shuffleArray(ALL_KOREAN_NAMES.filter(n => n !== korName)).slice(0, 3);
    const options = shuffleArray([korName, ...wrongOptions]);

    document.getElementById('quizOptions').innerHTML = options
      .map(opt => `<button class="quiz-option-btn" data-name="${opt}">${opt}</button>`)
      .join('');

    document.querySelectorAll('.quiz-option-btn').forEach(btn => {
      btn.addEventListener('click', () => checkQuizAnswer(btn.dataset.name, korName));
    });

    img.onload = null;
  } catch {
    document.getElementById('quizOptions').innerHTML = '<p class="quiz-loading">불러오기 실패. 건너뜁니다...</p>';
    setTimeout(advanceQuiz, 1500);
  }
}

function checkQuizAnswer(chosen, correct) {
  if (quizState.answering) return;
  quizState.answering = true;

  const isCorrect = chosen === correct;
  if (isCorrect) {
    quizState.score++;
    playCorrectJingle();
  }

  document.querySelectorAll('.quiz-option-btn').forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.name === correct) btn.classList.add('correct');
    else if (btn.dataset.name === chosen && !isCorrect) btn.classList.add('wrong');
  });

  document.getElementById('quizImg').classList.remove('silhouette');

  const feedback = document.getElementById('quizFeedback');
  feedback.textContent = isCorrect
    ? `정답! ${correct}입니다 🎉`
    : `틀렸습니다. 정답은 ${correct}입니다`;
  feedback.className = `quiz-feedback ${isCorrect ? 'correct' : 'wrong'}`;

  setTimeout(advanceQuiz, 2200);
}

function advanceQuiz() {
  quizState.index++;
  if (quizState.index >= QUIZ_TOTAL) {
    showQuizResult();
  } else {
    loadQuizQuestion();
  }
}

function showQuizResult() {
  document.getElementById('quizQuestion').classList.add('hidden');
  document.getElementById('quizResult').classList.remove('hidden');

  const s = quizState.score;
  const emoji = s >= 9 ? '🏆' : s >= 7 ? '🥇' : s >= 5 ? '🥈' : s >= 3 ? '🥉' : '😅';
  document.getElementById('quizResultEmoji').textContent = emoji;
  document.getElementById('quizResultScore').textContent = `${QUIZ_TOTAL}문제 중 ${s}개 정답!`;
}

// ===================== Daily Pokemon =====================
function getDailyEngName() {
  const today = new Date();
  const dateKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;

  try {
    const cached = JSON.parse(localStorage.getItem('daily_pokemon') || 'null');
    if (cached?.date === dateKey) return cached.name;
  } catch { /* ignore */ }

  const hash = dateKey.split('').reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) | 0, 0);
  const idx = Math.abs(hash) % ALL_KOREAN_NAMES.length;
  const engName = KOREAN_TO_ENGLISH[ALL_KOREAN_NAMES[idx]];

  try {
    localStorage.setItem('daily_pokemon', JSON.stringify({ date: dateKey, name: engName }));
  } catch { /* ignore */ }

  return engName;
}

document.getElementById('dailyBtn').addEventListener('click', async () => {
  try {
    const pokemon = await fetchPokemon(getDailyEngName());
    if (pokemon) showModal(pokemon);
  } catch { /* ignore */ }
});

// 모바일 필터 드롭다운
(function setupFilterDropdowns() {
  const labels = document.querySelectorAll('.filter-label[data-group]');
  labels.forEach(label => {
    label.addEventListener('click', e => {
      e.stopPropagation();
      const group = label.closest('.filter-group');
      const isOpen = group.classList.contains('filter-open');
      document.querySelectorAll('.filter-group.filter-open').forEach(g => g.classList.remove('filter-open'));
      if (!isOpen) group.classList.add('filter-open');
    });
  });

  // 태그 선택 시 드롭다운 닫기
  document.querySelector('.filters-wrapper')?.addEventListener('click', e => {
    if (e.target.classList.contains('tag')) {
      setTimeout(() => {
        document.querySelectorAll('.filter-group.filter-open').forEach(g => g.classList.remove('filter-open'));
      }, 120);
    }
  });

  // 바깥 클릭 시 닫기
  document.addEventListener('click', e => {
    if (!e.target.closest('.filter-group')) {
      document.querySelectorAll('.filter-group.filter-open').forEach(g => g.classList.remove('filter-open'));
    }
  });
})();

document.getElementById('quizBtn').addEventListener('click', openQuiz);
document.getElementById('quizClose').addEventListener('click', closeQuiz);
document.getElementById('quizRetry').addEventListener('click', openQuiz);
document.getElementById('quizResultClose').addEventListener('click', closeQuiz);
document.getElementById('quizOverlay').addEventListener('click', e => {
  if (e.target === document.getElementById('quizOverlay')) closeQuiz();
});
