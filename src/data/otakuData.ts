export interface RetroAvatar {
  id: string;
  label: string;
  bgGradient: string;
  accent: string;
}

export interface ClassicAnime {
  id: string;
  title: string;
  year: number;
  type: 'Anime TV' | 'Visual Novel' | 'OVA / Film';
  isMoe?: boolean;
  genre: string;
  studio: string;
  classicFormat: string;
  synopsis: string;
  eraNote: string;
  palette: [string, string, string];
  motif:
    | 'star'
    | 'mecha'
    | 'sakura'
    | 'sword'
    | 'spiral'
    | 'ribbon'
    | 'bell'
    | 'wing'
    | 'scarf'
    | 'ufo'
    | 'twins'
    | 'notebook'
    | 'moon'
    | 'music'
    | 'rose'
    | 'gear';
}

export interface ForumReply {
  id: string;
  author: string;
  avatarId: string;
  createdAt: string;
  text: string;
}

export interface ForumPost {
  id: string;
  author: string;
  avatarId: string;
  favoriteAnime: string;
  mood: string;
  title: string;
  message: string;
  createdAt: string;
  replies: ForumReply[];
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface RadioTrack {
  id: string;
  title: string;
  subtitle: string;
  bpm: number;
  waveform: 'square' | 'triangle' | 'sawtooth';
  notes: Array<{ freq: number; dur: number }>;
}

export interface MemberCardData {
  nick: string;
  favoriteAnime: string;
  avatarId: string;
  subnick: string;
  memberNumber: string;
  joinedAt: string;
}

export const RETRO_AVATARS: RetroAvatar[] = [
  {
    id: 'neko',
    label: 'Neko-chan',
    bgGradient: 'linear-gradient(135deg, #ff99cc 0%, #ff4da6 100%)',
    accent: '#fff0f7',
  },
  {
    id: 'ninja',
    label: 'Shonen Ninja',
    bgGradient: 'linear-gradient(135deg, #33adff 0%, #0066cc 100%)',
    accent: '#ff9900',
  },
  {
    id: 'magical',
    label: 'Mahou Shoujo',
    bgGradient: 'linear-gradient(135deg, #ffb3e6 0%, #9966ff 100%)',
    accent: '#ffe066',
  },
  {
    id: 'mecha',
    label: 'Mecha Pilot',
    bgGradient: 'linear-gradient(135deg, #667799 0%, #223355 100%)',
    accent: '#66ffcc',
  },
  {
    id: 'goth',
    label: 'Visual Kei',
    bgGradient: 'linear-gradient(135deg, #443355 0%, #1a1026 100%)',
    accent: '#ff66b2',
  },
  {
    id: 'gamer',
    label: 'Netcafe Otaku',
    bgGradient: 'linear-gradient(135deg, #33cc99 0%, #0088aa 100%)',
    accent: '#ffffff',
  },
];

export const MOOD_STATUSES: string[] = [
  'Watching episodes in RMVB',
  'Listening to J-Pop on Winamp',
  'Reading manga at the bookstore',
  'Downloading eps via mIRC / XDCC',
  'Practicing for Anime Karaoke',
  'Grinding Ragnarok Online',
];

export const FAVORITE_ANIME_CHOICES: string[] = [
  'Lucky Star',
  'Di Gi Charat',
  'Air',
  'Kanon',
  'Onegai☆Teacher',
  'Onegai☆Twins',
  'School Days',
  'K-On!',
  'Cardcaptor Sakura',
  'Azumanga Daioh',
  'Suzumiya Haruhi no Yuuutsu',
  'Clannad',
  'Tsukihime',
  'Higurashi no Naku Koro ni',
  'Fate/stay night',
  'Chobits',
  'Rozen Maiden',
  'Fullmetal Alchemist (2003)',
  'Naruto (Classic)',
  'Neon Genesis Evangelion',
];

export const ANIME_2000S_LIST: ClassicAnime[] = [
  {
    id: 'luckystar',
    title: 'Lucky Star (らき☆すた)',
    year: 2007,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Moe / Otaku Slice of Life',
    studio: 'Kyoto Animation',
    classicFormat: '48MB RMVB Fansub + Cocolog / FC2 Blog Templates',
    synopsis:
      'Konata Izumi — hardcore gamer, otaku, and manga collector — shares everyday high school life and hilarious debates about how to eat chocolate cornets with Kagami, Tsukasa, and Miyuki.',
    eraNote:
      'Took over 2007–2008 anime blogs with starry pink templates, Konata avatars, and convention flash mobs dancing to "Motteke! Sailor Fuku".',
    palette: ['#ff77b7', '#b8f542', '#3cb8ff'],
    motif: 'star',
  },
  {
    id: 'digicharat',
    title: 'Di Gi Charat',
    year: 1999,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Classic Moe / Chibi Comedy',
    studio: 'Madhouse / Broccoli',
    classicFormat: '4-min Shorts in XviD AVI / RealMedia',
    synopsis:
      'Alien princess Dejiko lands in Akihabara with her cat-ear bell cap and sidekick Puchiko to work at Gamers store and become a top idol — nyo~!',
    eraNote:
      'A foundational icon of the 1999–2003 moe wave! Dejiko’s "Me-kara Beam" and tiny bells ruled GeoCities animated GIF collections.',
    palette: ['#32c766', '#ffe066', '#ff80bf'],
    motif: 'bell',
  },
  {
    id: 'air',
    title: 'Air (TV & Visual Novel)',
    year: 2005,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Moe / Supernatural Drama',
    studio: 'Key / Kyoto Animation',
    classicFormat: 'Visual Novel (2000) + 50MB RMVB Anime (2005)',
    synopsis:
      'During a scorching coastal summer, wandering puppeteer Yukito meets sweet Misuzu Kamio and uncovers a thousand-year legend of a winged girl trapped in the sky.',
    eraNote:
      'Its opening theme "Tori no Uta" was nicknamed the "Otaku National Anthem" on 2005 forums and fueled countless Windows Movie Maker AMVs.',
    palette: ['#28a8ff', '#aef0ff', '#fff8d6'],
    motif: 'wing',
  },
  {
    id: 'kanon',
    title: 'Kanon (2006 / VN 1999)',
    year: 2006,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Moe / Winter Romance Drama',
    studio: 'Key / Kyoto Animation',
    classicFormat: 'Visual Novel (1999) + 24-ep Fansubbed AVI/RMVB',
    synopsis:
      'Returning after seven years to a snow-covered town, Yuuichi reconnects with girls tied to forgotten childhood memories — including Ayu and her iconic "Uguu~".',
    eraNote:
      'Pioneer of Key’s nakige moe boom! Ayu’s winged backpack and taiyaki cravings became staples in phpBB forum signatures.',
    palette: ['#4ba3ff', '#e8f6ff', '#ff8ec4'],
    motif: 'scarf',
  },
  {
    id: 'onegaiteacher',
    title: 'Onegai☆Teacher (Please Teacher!)',
    year: 2002,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Moe / Sci-Fi School Romance',
    studio: 'Daume',
    classicFormat: 'Fansubbed AVI + Import DVD Boxsets',
    synopsis:
      'Kei Kusanagi discovers his gorgeous new homeroom teacher, Mizuho Kazami, is actually an alien inspector — and the two end up in a secret marriage.',
    eraNote:
      'Mizuho Kazami in glasses by Lake Kizaki graced thousands of 1024x768 desktop wallpapers and anime convention posters in 2003–2006.',
    palette: ['#ff66b2', '#8ee5ff', '#1e4a8a'],
    motif: 'ufo',
  },
  {
    id: 'onegaitwins',
    title: 'Onegai☆Twins (Please Twins!)',
    year: 2003,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Moe / Romantic Comedy',
    studio: 'Daume',
    classicFormat: 'Fansub RMVB + Burned 12-ep CD-R',
    synopsis:
      'Maiku Kamishiro lives alone until two lookalike girls from an old photograph, Miina and Karen, show up at his door claiming one of them might be his twin sister.',
    eraNote:
      'Spiritual successor to Onegai Teacher set at the same lake, featuring I’ve Sound J-Pop tracks blasting on Winamp.',
    palette: ['#3fb5ff', '#ff99cc', '#d4ff80'],
    motif: 'twins',
  },
  {
    id: 'schooldays',
    title: 'School Days (VN & Anime)',
    year: 2005,
    type: 'Visual Novel',
    isMoe: true,
    genre: 'Animated Visual Novel / School Drama',
    studio: '0verflow / TNK',
    classicFormat: '8GB DVD-ROM Visual Novel + 2007 Fansub Anime',
    synopsis:
      'Makoto Itou asks Sekai Saionji to help him get close to Kotonoha Katsura using a phone-charm photo, triggering a chaotic love triangle with unforgettable routes.',
    eraNote:
      'Famous for being a fully animated branching Visual Novel — and for sparking the legendary "Nice Boat" forum meme in 2007.',
    palette: ['#ff4da6', '#ffe6f0', '#990033'],
    motif: 'notebook',
  },
  {
    id: 'kon',
    title: 'K-On!',
    year: 2009,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Moe / Music / Slice of Life',
    studio: 'Kyoto Animation',
    classicFormat: '720p Fansub MP4 + Ho-kago Tea Time CDs',
    synopsis:
      'To save her school’s Light Music Club from being disbanded, carefree Yui Hirasawa joins without knowing how to play anything, forming a beloved band over tea and cake.',
    eraNote:
      'Closed out the 2000s by defining modern Kyoto Animation moe and filling convention halls with Mio and Yui cosplayers.',
    palette: ['#ff884d', '#fff0b3', '#ff5cab'],
    motif: 'music',
  },
  {
    id: 'ichigomashimaro',
    title: 'Ichigo Mashimaro (Strawberry Marshmallow)',
    year: 2005,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Moe / Everyday Comedy',
    studio: 'Daume',
    classicFormat: 'AVI / RMVB Fansubs + Pastel Icon Packs',
    synopsis:
      'The hilarious, sugar-coated everyday antics of college girl Nobue, her little sister Chika, and their cheeky friends Miu, Matsuri, and Ana Coppola.',
    eraNote:
      'Pure "cute girls doing cute things" energy — a staple in 100x100 LiveJournal icons and Y2K pastel avatar galleries.',
    palette: ['#ff6b9d', '#ffe3ec', '#a8f070'],
    motif: 'ribbon',
  },
  {
    id: 'paniponi',
    title: 'Pani Poni Dash!',
    year: 2005,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Moe / Surreal Parody Comedy',
    studio: 'Shaft',
    classicFormat: 'RMVB Fansubs packed with Giant TL Notes',
    synopsis:
      '11-year-old MIT prodigy Rebecca "Becky" Miyamoto teaches an unruly high school class full of eccentric students, pop-culture gags, and alien rabbits.',
    eraNote:
      'Had so many rapid-fire chalkboard jokes that fansubbers had to typeset three colored subtitle tracks on screen at once.',
    palette: ['#ffb84d', '#fff5cc', '#38aef8'],
    motif: 'star',
  },
  {
    id: 'rozenmaiden',
    title: 'Rozen Maiden',
    year: 2004,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Gothic Moe / Fantasy',
    studio: 'Nomad',
    classicFormat: 'RMVB Fansubs + Gothic Lolita Cosplays',
    synopsis:
      'Shut-in Jun Sakurada winds up a mysterious antique doll named Shinku and gets pulled into the Alice Game among seven living porcelain sisters.',
    eraNote:
      'Suiseiseki’s "desu~" catchphrase became one of the biggest mid-2000s anime imageboard and signature GIF memes.',
    palette: ['#cc1f4d', '#ffd6e2', '#261a2b'],
    motif: 'rose',
  },
  {
    id: 'hidamari',
    title: 'Hidamari Sketch',
    year: 2007,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Moe / Art School Slice of Life',
    studio: 'Shaft',
    classicFormat: 'Weekly MP4 / RMVB Fansub Releases',
    synopsis:
      'Young artist Yuno gets accepted into Yamabuki Arts High School and moves into the cozy Hidamari Apartments alongside Miyako, Hiro, and Sae.',
    eraNote:
      'Ume Aoki’s signature "wide-face" chibi art and Shaft’s collage openings defined late-2000s cozy moe.',
    palette: ['#ffd633', '#fffbe0', '#ff80bf'],
    motif: 'sakura',
  },
  {
    id: 'sakura',
    title: 'Cardcaptor Sakura',
    year: 1998,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Mahou Shoujo / Adventure',
    studio: 'Madhouse',
    classicFormat: 'Toonami / Kids’ WB Broadcast + Tokyopop Manga',
    synopsis:
      'Sakura Kinomoto accidentally scatters the magical Clow Cards from her father’s basement book and must recapture them with guardian beast Kero and best friend Tomoyo.',
    eraNote:
      'An absolute 2000s gateway classic that inspired countless pink-starry GeoCities shrines and character fanlistings.',
    palette: ['#ff66b2', '#ffd6eb', '#ffe066'],
    motif: 'sakura',
  },
  {
    id: 'bebop',
    title: 'Cowboy Bebop',
    year: 1998,
    type: 'Anime TV',
    genre: 'Sci-Fi / Noir / Action',
    studio: 'Sunrise',
    classicFormat: '230MB Dual-Audio XviD AVI (Fansub)',
    synopsis:
      'In 2071, bounty hunter Spike Spiegel and the ragtag crew of the spaceship Bebop drift across the solar system chasing bounties to a timeless jazz soundtrack.',
    eraNote:
      'Adult Swim late-night legend and a must-have title in every anime fan’s burned CD-R binder.',
    palette: ['#1e3a5f', '#4ca6ff', '#ffcc33'],
    motif: 'star',
  },
  {
    id: 'chobits',
    title: 'Chobits',
    year: 2002,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Romantic Comedy / Sci-Fi',
    studio: 'Madhouse',
    classicFormat: '42MB RMVB (RealPlayer 10)',
    synopsis:
      'Prep student Hideki discovers a discarded Persocom android in the trash who can only say "Chii" — sparking a sweet romance wrapped in mystery.',
    eraNote:
      'Its opening song "Let Me Be With You" auto-played on practically half the anime blogs and Myspace profiles of 2004.',
    palette: ['#ff80bf', '#fff0f8', '#66ccff'],
    motif: 'ribbon',
  },
  {
    id: 'fma2003',
    title: 'Fullmetal Alchemist (2003)',
    year: 2003,
    type: 'Anime TV',
    genre: 'Dark Fantasy / Adventure',
    studio: 'Bones',
    classicFormat: 'Fansub RMVB + Adult Swim Broadcast',
    synopsis:
      'Brothers Edward and Alphonse Elric search for the legendary Philosopher’s Stone to restore their bodies after a forbidden alchemy ritual goes horribly wrong.',
    eraNote:
      'One of the biggest anime pillars of the mid-2000s and guaranteed fuel for dramatic Linkin Park AMVs.',
    palette: ['#b8293d', '#ffd966', '#2b3a4a'],
    motif: 'star',
  },
  {
    id: 'azumanga',
    title: 'Azumanga Daioh',
    year: 2002,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Moe / Comedy Slice of Life',
    studio: 'J.C.Staff',
    classicFormat: 'Fansub AVI via mIRC (#anime-fansub)',
    synopsis:
      'The delightfully weird high school years of child prodigy Chiyo-chan, daydreamer Osaka, energetic Tomo, and their unforgettable teachers.',
    eraNote:
      'Source of half the animated signature GIFs, "Oh my gah!" soundboards, and 100x100 forum avatars between 2004 and 2007.',
    palette: ['#ff9933', '#fff5cc', '#66bbff'],
    motif: 'ribbon',
  },
  {
    id: 'haruhi',
    title: 'The Melancholy of Haruhi Suzumiya',
    year: 2006,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Comedy / School Mystery',
    studio: 'Kyoto Animation',
    classicFormat: '55MB RMVB + SOS Brigade MP3 Packs',
    synopsis:
      'Cynical student Kyon is dragged by eccentric Haruhi Suzumiya into forming the SOS Brigade to hunt aliens, time travelers, and espers — unaware she bends reality itself.',
    eraNote:
      'Every anime convention from 2006–2008 had a packed courtyard dancing "Hare Hare Yukai" in complete sync.',
    palette: ['#0088ee', '#ffe666', '#ff4da6'],
    motif: 'star',
  },
  {
    id: 'codegeass',
    title: 'Code Geass: Lelouch of the Rebellion',
    year: 2006,
    type: 'Anime TV',
    genre: 'Mecha / Strategy / Drama',
    studio: 'Sunrise',
    classicFormat: 'Weekly Fansub MP4 / RMVB',
    synopsis:
      'Exiled prince Lelouch gains the supernatural power of Geass and adopts the masked persona Zero to lead a rebellion against the Britannian Empire.',
    eraNote:
      'Triggered 40-page weekly theory threads on anime forums hours before fansubs even finished encoding.',
    palette: ['#3d2352', '#ff3385', '#ffd11a'],
    motif: 'mecha',
  },
  {
    id: 'gurren',
    title: 'Tengen Toppa Gurren Lagann',
    year: 2007,
    type: 'Anime TV',
    genre: 'Mecha / Super Robot / Action',
    studio: 'Gainax',
    classicFormat: '720p Fansub MKV / XviD AVI',
    synopsis:
      'Simon and Kamina break out of their underground village piloting the tiny mech Lagann to battle Beastmen and pierce the heavens.',
    eraNote:
      'Kamina’s pointy red shades became mandatory convention cosplay gear across every hallway in 2007–2008.',
    palette: ['#ff4433', '#ffcc00', '#0099ff'],
    motif: 'spiral',
  },
  {
    id: 'clannad',
    title: 'Clannad (Visual Novel & Anime)',
    year: 2004,
    type: 'Visual Novel',
    isMoe: true,
    genre: 'Visual Novel / School Drama & Romance',
    studio: 'Key / Kyoto Animation',
    classicFormat: 'Full-Voice Visual Novel + Fan Translation Patch',
    synopsis:
      'Delinquent student Tomoya Okazaki meets Nagisa Furukawa at the foot of the school hill and helps her revive the drama club, changing everyone’s lives.',
    eraNote:
      'Crown jewel of 2000s Visual Novel communities — responsible for making entire forums cry to "Dango Daikazoku".',
    palette: ['#ff88bb', '#fff3f8', '#55bbff'],
    motif: 'sakura',
  },
  {
    id: 'fate',
    title: 'Fate/stay night',
    year: 2006,
    type: 'Visual Novel',
    genre: 'Urban Fantasy / Action',
    studio: 'Type-Moon / Studio Deen',
    classicFormat: '4-Part RapidShare ISO + 24-ep Anime',
    synopsis:
      'Young magus Shirou Emiya accidentally summons Heroic Spirit Saber and is thrust into the Fifth Holy Grail War alongside Rin Tohsaka.',
    eraNote:
      'Popularized collaborative fan-translation patches across 2000s Visual Novel forums and IRC channels.',
    palette: ['#1a4d99', '#ffd24d', '#e6f2ff'],
    motif: 'sword',
  },
  {
    id: 'tsukihime',
    title: 'Tsukihime (月姫)',
    year: 2000,
    type: 'Visual Novel',
    genre: 'Visual Novel / Supernatural Mystery',
    studio: 'Type-Moon',
    classicFormat: 'Doujin CD-ROM + Mirror Moon English Patch',
    synopsis:
      'Shiki Tohno sees "lines of death" across people and objects. Crossing paths with vampire princess Arcueid Brunestud pulls him into five dark routes.',
    eraNote:
      'The 2000 indie doujin Visual Novel that launched Type-Moon long before Fate/stay night ever existed.',
    palette: ['#19284d', '#a6c8ff', '#ff4d6d'],
    motif: 'moon',
  },
  {
    id: 'higurashi',
    title: 'Higurashi: When They Cry',
    year: 2002,
    type: 'Visual Novel',
    isMoe: true,
    genre: 'Sound Novel / Psychological Mystery',
    studio: '07th Expansion / Studio Deen',
    classicFormat: '8-Chapter Sound Novel + 2006 RMVB Anime',
    synopsis:
      'In the sleepy mountain village of Hinamizawa, Keiichi Maebara befriends Rena, Mion, Satoko, and Rika — until the terrifying annual Watanagashi curse strikes.',
    eraNote:
      'The whiplash between adorable moe club games and pure horror hooked every 2006 mystery forum.',
    palette: ['#2e1938', '#ff3b6b', '#b8f542'],
    motif: 'notebook',
  },
  {
    id: 'dacapo',
    title: 'D.C. ~Da Capo~',
    year: 2002,
    type: 'Visual Novel',
    isMoe: true,
    genre: 'Visual Novel / Romance & Fantasy',
    studio: 'Circus',
    classicFormat: 'PC Visual Novel + 2003 Anime TV',
    synopsis:
      'On crescent-shaped Hatsunejima island, where cherry blossoms bloom all year round, Jun’ichi lives alongside girls blessed with gentle magical quirks.',
    eraNote:
      'A massive early-2000s moe Visual Novel sensation that spawned endless fanart, spin-offs, and vocal albums.',
    palette: ['#ff8ac7', '#fff2f8', '#7cd6ff'],
    motif: 'sakura',
  },
  {
    id: 'shuffle',
    title: 'Shuffle!',
    year: 2004,
    type: 'Visual Novel',
    isMoe: true,
    genre: 'Visual Novel / Fantasy Romance',
    studio: 'Navel / Asread',
    classicFormat: 'PC Visual Novel + 24-ep Fansub RMVB',
    synopsis:
      'After gates connect the human, god, and demon realms, ordinary student Rin Tsuchimi finds princesses Sia and Nerine moving in right next door.',
    eraNote:
      'A staple recommendation in every 2005 romance-fantasy thread for fans watching RealPlayer encodes.',
    palette: ['#59b5ff', '#ffe073', '#ff77b7'],
    motif: 'wing',
  },
  {
    id: 'sayanouta',
    title: 'Saya no Uta (The Song of Saya)',
    year: 2003,
    type: 'Visual Novel',
    genre: 'Visual Novel / Eldritch Sci-Fi Horror',
    studio: 'Nitroplus (Gen Urobuchi)',
    classicFormat: 'PC Visual Novel + Fan Translation Patch',
    synopsis:
      'After a tragic accident alters his senses, Fuminori perceives the entire world as grotesque flesh — except for Saya, a mysterious girl who looks pure and human.',
    eraNote:
      'One of the most talked-about cult Visual Novels of the 2000s thanks to its haunting soundtrack and unforgettable script.',
    palette: ['#4d0f28', '#ff4d88', '#d6ff99'],
    motif: 'rose',
  },
  {
    id: 'littlebusters',
    title: 'Little Busters!',
    year: 2007,
    type: 'Visual Novel',
    isMoe: true,
    genre: 'Visual Novel / Friendship & Drama',
    studio: 'Key',
    classicFormat: 'Full-Voice DVD Visual Novel + Fan Patch',
    synopsis:
      'Riki Naoe and his tight-knit childhood friends start a chaotic baseball team before graduation while hiding a deeply emotional secret about their world.',
    eraNote:
      'Key’s beloved 2007 follow-up to Air and Clannad during the golden era of fan-translated Visual Novels.',
    palette: ['#3cb8ff', '#ffe066', '#ff6eb4'],
    motif: 'star',
  },
  {
    id: 'steinsgate',
    title: 'Steins;Gate',
    year: 2009,
    type: 'Visual Novel',
    genre: 'Visual Novel / Time-Travel Sci-Fi',
    studio: '5pb. / Nitroplus',
    classicFormat: 'Visual Novel (Xbox 360 / PC 2009)',
    synopsis:
      'In Akihabara, self-proclaimed mad scientist Rintaro Okabe and his lab members accidentally invent a microwave device capable of sending text messages into the past.',
    eraNote:
      'Crowned the end of the 2000s with deep callbacks to @channel boards, retro PCs, and internet lore.',
    palette: ['#2b3445', '#ff9933', '#66e0ff'],
    motif: 'gear',
  },
  {
    id: 'toradora',
    title: 'Toradora!',
    year: 2008,
    type: 'Anime TV',
    isMoe: true,
    genre: 'Romantic Comedy',
    studio: 'J.C.Staff',
    classicFormat: '50MB RMVB + MP4 Fansubs',
    synopsis:
      'Gentle-hearted Ryuuji teams up with fierce "Palmtop Tiger" Taiga Aisaka in a secret pact to help each other confess to their respective crushes.',
    eraNote:
      'Defined the golden era of weekly seasonal anime episode review blogs right at the turn of the decade.',
    palette: ['#ff6699', '#ffaa33', '#ffffff'],
    motif: 'ribbon',
  },
  {
    id: 'naruto',
    title: 'Naruto (Classic Era)',
    year: 2002,
    type: 'Anime TV',
    genre: 'Shonen / Ninja Action',
    studio: 'Pierrot',
    classicFormat: 'Dattebayo Fansub AVI/RMVB + Weekly Scanlations',
    synopsis:
      'Outcast ninja Naruto Uzumaki dreams of earning his village’s respect and becoming Hokage while mastering forbidden techniques alongside Team 7.',
    eraNote:
      'Hidden Leaf headbands dominated every weekend anime meetup and convention stage in the mid-2000s.',
    palette: ['#ff7700', '#0088ee', '#ffe680'],
    motif: 'spiral',
  },
];

export const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: 'post-1',
    author: 'Konata_Chan_08',
    avatarId: 'neko',
    favoriteAnime: 'Lucky Star',
    mood: 'Reading manga at the bookstore',
    title: 'Grabbed Cardcaptor Sakura vol. 12 + a burned AMV CD!',
    message:
      'Just got back from the comic shop and finally completed my Sakura shelf! Also picked up a bootleg DVD packed with 25 Chobits & Di Gi Charat episodes in RMVB. Anyone going to the summer anime con this weekend for a Lucky Star cosplay meetup?',
    createdAt: '06/23/2008 at 6:42 PM',
    replies: [
      {
        id: 'rep-1',
        author: 'Kenshin_99',
        avatarId: 'ninja',
        createdAt: '06/23/2008 at 7:15 PM',
        text: 'Count me in!! Heading there Sunday with my forum guild — just finishing ironing my Konata ribbon lol.',
      },
    ],
  },
  {
    id: 'post-2',
    author: 'Zero_Britannia',
    avatarId: 'mecha',
    favoriteAnime: 'Code Geass',
    mood: 'Downloading eps via mIRC / XDCC',
    title: 'Dial-up disconnected at 98% on my FMA episode T_T',
    message:
      'Unbelievable! Left the PC running from midnight to 5 AM grabbing a 175MB XviD AVI from an mIRC XDCC bot, and my mom picked up the phone with 3MB left... Guess I am hunting for a 45MB RMVB mirror on Megaupload now >_<',
    createdAt: '06/21/2008 at 9:10 AM',
    replies: [
      {
        id: 'rep-2',
        author: 'Haruhi_SOS',
        avatarId: 'magical',
        createdAt: '06/21/2008 at 11:04 AM',
        text: 'Use FlashGet or GetRight!! It resumes broken downloads if dial-up drops — literally saved my Kanon marathon last week.',
      },
    ],
  },
  {
    id: 'post-3',
    author: 'L_Lawliet_2007',
    avatarId: 'goth',
    favoriteAnime: 'Death Note',
    mood: 'Practicing for Anime Karaoke',
    title: 'Which anime OP are you singing at the convention karaoke?',
    message:
      'Memorizing the romaji lyrics to Motteke! Sailor Fuku and Tori no Uta so I do not freeze on stage! Also brought a USB stick full of Evangelion and Air MIDI loops for our club radio. Drop your favorite classics in the guestbook!',
    createdAt: '06/16/2008 at 9:33 PM',
    replies: [],
  },
];

export const INITIAL_POLL = {
  question: 'What is the best format to download anime episodes?',
  options: [
    { id: 'rmvb', label: '48MB RMVB (plays super light in RealPlayer!)', votes: 48 },
    { id: 'avi', label: '175MB XviD AVI via mIRC XDCC fansubs', votes: 34 },
    { id: 'dvd', label: 'Convention bootleg DVD (12 eps on one disc)', votes: 29 },
    { id: 'mp4', label: 'Direct MP4 on Megaupload / RapidShare', votes: 17 },
  ] as PollOption[],
};

export const MARQUEE_NEWS: string[] = [
  '★ UPDATE: Switched our club layout to Frutiger Aero + Lucky☆Star 2008 Edition!',
  '★ CON MEETUP: Lucky Star & Haruhi dance practice confirmed by the main fountain at 10 AM!',
  '★ FANSUBBER: Air & Kanon remastered 50MB RMVB packs now mirrored on 4shared!',
  '★ KARAOKE: Sign-ups open for Sunday Anime Karaoke — bring your backing track on CD-R!',
  '★ SCANLATOR: Recruiting cleaner & typesetter fluent in Photoshop CS2!',
  '★ CLUB: Generate your retro ID card on the left and chat with OMGkawaiiAngel Bot!',
];

export const RADIO_TRACKS: RadioTrack[] = [
  {
    id: 'track-0',
    title: '00. Lucky_Star_Motteke.mid',
    subtitle: '2008 Blog Theme · Happy Chiptune',
    bpm: 168,
    waveform: 'square',
    notes: [
      { freq: 659.25, dur: 0.16 },
      { freq: 783.99, dur: 0.16 },
      { freq: 880.0, dur: 0.22 },
      { freq: 783.99, dur: 0.16 },
      { freq: 659.25, dur: 0.16 },
      { freq: 587.33, dur: 0.22 },
      { freq: 659.25, dur: 0.16 },
      { freq: 783.99, dur: 0.16 },
      { freq: 987.77, dur: 0.28 },
      { freq: 880.0, dur: 0.18 },
      { freq: 783.99, dur: 0.22 },
      { freq: 1046.5, dur: 0.34 },
    ],
  },
  {
    id: 'track-1',
    title: '01. Sakura_Card_Theme.mid',
    subtitle: 'Chiptune OST · 128 kbps MIDI',
    bpm: 132,
    waveform: 'triangle',
    notes: [
      { freq: 523.25, dur: 0.25 },
      { freq: 659.25, dur: 0.25 },
      { freq: 783.99, dur: 0.5 },
      { freq: 698.46, dur: 0.25 },
      { freq: 659.25, dur: 0.25 },
      { freq: 587.33, dur: 0.5 },
      { freq: 523.25, dur: 0.25 },
      { freq: 587.33, dur: 0.25 },
      { freq: 659.25, dur: 0.5 },
      { freq: 783.99, dur: 0.25 },
      { freq: 880.0, dur: 0.25 },
      { freq: 783.99, dur: 0.75 },
    ],
  },
  {
    id: 'track-2',
    title: '02. Shonen_Ninja_OP.mid',
    subtitle: '2000s Energy · Synth Rock',
    bpm: 152,
    waveform: 'square',
    notes: [
      { freq: 440.0, dur: 0.2 },
      { freq: 440.0, dur: 0.2 },
      { freq: 523.25, dur: 0.2 },
      { freq: 587.33, dur: 0.3 },
      { freq: 659.25, dur: 0.3 },
      { freq: 587.33, dur: 0.2 },
      { freq: 523.25, dur: 0.2 },
      { freq: 493.88, dur: 0.4 },
      { freq: 392.0, dur: 0.2 },
      { freq: 440.0, dur: 0.2 },
      { freq: 523.25, dur: 0.4 },
      { freq: 659.25, dur: 0.4 },
    ],
  },
  {
    id: 'track-3',
    title: '03. Tokyo_Neon_Angel.mid',
    subtitle: 'Late-Night Classic · 8-Bit',
    bpm: 138,
    waveform: 'sawtooth',
    notes: [
      { freq: 523.25, dur: 0.35 },
      { freq: 622.25, dur: 0.35 },
      { freq: 698.46, dur: 0.25 },
      { freq: 622.25, dur: 0.25 },
      { freq: 698.46, dur: 0.25 },
      { freq: 698.46, dur: 0.25 },
      { freq: 698.46, dur: 0.25 },
      { freq: 932.33, dur: 0.25 },
      { freq: 830.61, dur: 0.25 },
      { freq: 783.99, dur: 0.25 },
      { freq: 698.46, dur: 0.25 },
      { freq: 783.99, dur: 0.5 },
    ],
  },
  {
    id: 'track-4',
    title: '04. Brigade_Dance_SOS.mid',
    subtitle: 'Akihabara J-Pop · Eurobeat',
    bpm: 160,
    waveform: 'square',
    notes: [
      { freq: 587.33, dur: 0.2 },
      { freq: 659.25, dur: 0.2 },
      { freq: 783.99, dur: 0.2 },
      { freq: 880.0, dur: 0.3 },
      { freq: 783.99, dur: 0.2 },
      { freq: 659.25, dur: 0.2 },
      { freq: 587.33, dur: 0.2 },
      { freq: 659.25, dur: 0.2 },
      { freq: 783.99, dur: 0.3 },
      { freq: 987.77, dur: 0.3 },
      { freq: 880.0, dur: 0.4 },
      { freq: 783.99, dur: 0.4 },
    ],
  },
];
