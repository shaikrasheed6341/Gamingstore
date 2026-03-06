export interface Game {
    id: string;
    title: string;
    description: string;
    price: number;
    image: string;
    rating: number;
    category?: string | null;
    releaseDate: string;
}

export const gamesData: Game[] = [
    {
        "id": "2539430",
        "title": "Black Dragon Mage Playtest",
        "description": "A very immersive and fantastic game that you must play to believe.",
        "price": 56.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2539430/header.jpg?t=1699268702",
        "rating": 4.3,
        "category": "Action",
        "releaseDate": "2020-01-01"
    },
    {
        "id": "496350",
        "title": "Supipara - Chapter 1 Spring Has Come!",
        "description": "Spring has come, and our protagonist, Yukinari, returns home after 7 years. Between his second cousin Sakura, who meets him outside in a full maid outfit, Hotaru, a half-Japanese beauty with a sharp tongue, and the lazy scheming witch Alice - life just got way more interesting!",
        "price": 55.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/496350/header.jpg?t=1725519097",
        "rating": 4.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1034400",
        "title": "Mystery Solitaire The Black Raven",
        "description": "Discover an entrancing and spectacular world!",
        "price": 43.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1034400/header.jpg?t=1687434115",
        "rating": 4.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3292190",
        "title": "버튜버 파라노이아 - Vtuber Paranoia",
        "description": "Yuha! I'll start the broadcast! Hakko's extreme survival time",
        "price": 46.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3292190/header.jpg?t=1742217574",
        "rating": 3.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3631080",
        "title": "Maze Quest VR",
        "description": "Its not just a Maze; its a Quest! Enter the captivating realm of Maze Quest, where each unexpected turn presents fresh challenges, hidden treasures, and unexpected surprises! Navigate through intricate mazes, collecting objects and dodging obstacles, all while racing against the clock. 24 Levels!",
        "price": 6.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3631080/2a78ae30e350862e415889f097e422855eca25b9/header.jpg?t=1746637727",
        "rating": 4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1654170",
        "title": "Agony VR",
        "description": "Agony VR is a first-person survival horror game. You will take on a role of trapped soul placed in the middle of hellish chaos without any memories about your past. During your journey, you will get to know, that the only way out of this place requires a meeting with the Red Goddess.",
        "price": 8.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1654170/header.jpg?t=1681546360",
        "rating": 3.9,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1934300",
        "title": "Armored Brigade II",
        "description": "Armored Brigade II revolutionizes real-time tactical warfare in 3D, focusing on the intense combined arms combat of the Cold War era, from 1965 to 1991. Boasting a meticulously researched database and huge real-world terrain maps, this game offers an unparalleled combat simulation experience.",
        "price": 35.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1934300/header.jpg?t=1758720574",
        "rating": 5,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "700340",
        "title": "Galacatraz: Eject Equip Escape",
        "description": "Escape Galacatraz, the universe's most secure detainment facility, in this side scrolling twin stick shooter! GAMEPAD REQUIRED!",
        "price": 40.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/700340/header.jpg?t=1517945104",
        "rating": 4.7,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1157670",
        "title": "Hepta Beats",
        "description": "Hepta Beats is a 2D side-view platformer game in which the levels are controlled by the rhythm, predict adversities by following the rhythm to surpass the challenges.",
        "price": 56.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1157670/header.jpg?t=1620416344",
        "rating": 4.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1540330",
        "title": "MUMBA IV: Egypt Jewels",
        "description": "Your task in MUMBA IV is to destroy coloured jewels in a limited number of moves and earn the highest possible number of points. The players of all age groups will definitely like amazing graphics and fun gameplay. MUMBA is watching You. He won't give you the jewels.",
        "price": 9.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1540330/header.jpg?t=1766070604",
        "rating": 4.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1946890",
        "title": "Codename: Warlock Playtest",
        "description": "A very immersive and fantastic game that you must play to believe.",
        "price": 62.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1946890/header.jpg?t=1648237249",
        "rating": 4.3,
        "category": "Action",
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1108640",
        "title": "OMNIMUS",
        "description": "Omnimus. Welcome to the future! A visual novel about a daring experiment.",
        "price": 55.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1108640/header.jpg?t=1754321404",
        "rating": 4.8,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1025440",
        "title": "Fantasy General II",
        "description": "The fantasy wargaming classic is back! Lead powerful heroes and mighty armies into battle in this critically acclaimed turn-based strategy milestone. Level up and train your units and guide them through a gripping story campaign to decide the fate of a world on the brink of destruction.",
        "price": 58.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1025440/header.jpg?t=1745952562",
        "rating": 4.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2113450",
        "title": "Forests, Fields and Fortresses",
        "description": "Forests, Fields and Fortresses - is a mix of a puzzle and a board game in which you have to build your kingdom.",
        "price": 14.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2113450/header.jpg?t=1680682574",
        "rating": 4.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2922740",
        "title": "DogDogDog",
        "description": "'DogDogDog' is a horror adventure game set in modern times. Recently, you have been feeling like someone is stalking you, making you anxious with the feeling of being watched and hearing noises everywhere. Suddenly, you recall your past pet dog, only to encounter a 'DOG' in the present.",
        "price": 43.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2922740/header.jpg?t=1761522090",
        "rating": 4.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1282900",
        "title": "Bacon Quest - Lovers' Beef Special Edition",
        "description": "Bacon Quest: Lovers' Beef is a light-hearted dungeon crawler featuring Syren a sexy succubus and her cute friend Aoi. Battle through each stage finding hidden gallery images, loot and hentai scenes.",
        "price": 54.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1282900/header.jpg?t=1620700590",
        "rating": 5,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2517090",
        "title": "Challenge from the Black Cat",
        "description": "Old-fashioned block crumbling with a cat motif Simple controls allow a wide range of players from small children to adults! It also comes with an ending! The volume has been increased to play up to a total of 10 stages! Can you win the challenge from the black cat?",
        "price": 26.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2517090/header.jpg?t=1698964136",
        "rating": 4.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "328460",
        "title": "Redline",
        "description": "It's 2066 and the world is a different place. While the privileged insiders live in fertile domed cities, the rest of us fight for survival in the wastelands. Rival gangs battle for supremacy, turf control and valuable resources. In order for a young man to succeed he must make the right choices about his future.",
        "price": 13.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/328460/header.jpg?t=1689356919",
        "rating": 3.7,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2260230",
        "title": "Midnight Dash",
        "description": "Midnight Dash is an difficult 2D platformer. It tells the story about Sean and Piu the light source.",
        "price": 56.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2260230/header.jpg?t=1707845695",
        "rating": 4.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2403000",
        "title": "Fantasy Amusement Park",
        "description": "Gameplay introduction This is a casual elimination + Visual Novel game, players need to fight against different bosses, and seal different levels in the amusement park location, escape from the amusement park",
        "price": 16.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2403000/header.jpg?t=1728974654",
        "rating": 3.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2713630",
        "title": "Black Market",
        "description": "Black Market is an item shop simulator where you are a shopkeeper that pawns items and strikes deals with your villainous customers in order to make rent. It’s a cutthroat world out there.",
        "price": 58.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2713630/header.jpg?t=1737717917",
        "rating": 3.9,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1607040",
        "title": "Evertried",
        "description": "Evertried is an isometric, tactical rogue-lite where strategic positioning and quick wit in grid-based combat are the key to success. Make clever use of attacks, movement, skills and hazards to clear floors of enemies and advance higher toward your destiny in the afterlife.",
        "price": 34.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1607040/header.jpg?t=1751608091",
        "rating": 3.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "815170",
        "title": "Zombie World",
        "description": "Zombies have captured your city driving your jet backpack and recaptured with your team-mate This is an open world,Some zombies received a lot of radiation exposure has mutated a very huge hope that you will not be scared Some zombies move at a surprising rate and skip obstacles.",
        "price": 38.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/815170/header.jpg?t=1613115585",
        "rating": 3.9,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2072070",
        "title": "RPG Plus - Virtual Tabletop",
        "description": "RPG Plus is a cross-platform virtual tabletop including chat, character sheet, 2D/3D map maker, and campaign manager for every kind of role-playing game, like D&amp;D and pathfinder. Give your virtual TTRPG adventure a new dimension. Now it's your turn to roll RPG+!",
        "price": 44.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2072070/header.jpg?t=1765805967",
        "rating": 3.5,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2349750",
        "title": "CyberVault Playtest",
        "description": "A very immersive and fantastic game that you must play to believe.",
        "price": 26.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2349750/header.jpg?t=1678315795",
        "rating": 4.7,
        "category": "Action",
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2628280",
        "title": "A Night In Omar's Burger Playtest",
        "description": "A very immersive and fantastic game that you must play to believe.",
        "price": 19.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2628280/header.jpg?t=1708806542",
        "rating": 3.7,
        "category": "Action",
        "releaseDate": "2020-01-01"
    },
    {
        "id": "688420",
        "title": "Bad North: Jotunn Edition",
        "description": "Bad North is a charming but brutal real-time tactics roguelite. Defend your idyllic island kingdom against a horde of Viking invaders, as you lead the desperate exodus of your people. Command your loyal subjects to take full tactical advantage of the unique shape of each island.",
        "price": 28.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/688420/header.jpg?t=1766091313",
        "rating": 3.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "657010",
        "title": "Lucky Night: Texas Hold'em VR",
        "description": "Have an enjoyable Texas hold’em game in virtual room with real players by HTC Vive or Oculus Rift.",
        "price": 60.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/657010/header.jpg?t=1596523255",
        "rating": 3.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3281190",
        "title": "They Yearn For The Mines",
        "description": "'Can you feel it?..... The yearning for the mines!' Are you ready to send some Goblins into the Mines? In this fast paced action adventure game your job is to guide many many Goblins through the Mine to either their death or the sweet sweet glory of reaching the ore!",
        "price": 54.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3281190/ec65fd11f5fae5799b23e95055fc5e45dda2d530/header.jpg?t=1742390211",
        "rating": 4.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2260360",
        "title": "Zooblies",
        "description": "Pause time, drag blue objects around, and dodge different species of Zooblies in this physics-based puzzle platformer!",
        "price": 31.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2260360/header.jpg?t=1673878702",
        "rating": 4.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1514380",
        "title": "COGEN: Sword of Rewind / COGEN: 大鳥こはくと刻の剣",
        "description": "Rewind, rethink, redo. COGEN is a brand-new kind of 2D action game where there's no time for death.",
        "price": 18.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1514380/header.jpg?t=1700552737",
        "rating": 4.8,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "496910",
        "title": "DrumKit VR - Play drum kit in the world of VR",
        "description": "' DrumKit VR ' is a VR game lets you play drum kit in VR world. Currently support HTC Vive.",
        "price": 40.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/496910/header.jpg?t=1468034760",
        "rating": 4.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2334500",
        "title": "Wizard Shrimp",
        "description": "Wizard Shrimp™ is a bullet-hell roguelite game where you play as a Shrimp who is inexplicably also a Wizard?! Battle your way out of a slimy swamp, escape amethyst caves, and climb the Mushroom Wizard's Tower to become the most powerful Shrimp this world has ever seen!",
        "price": 50.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2334500/header.jpg?t=1742670206",
        "rating": 4.9,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2075820",
        "title": "Controller Sync",
        "description": "Arcade multiplayer game Ideal for practising controller skills",
        "price": 36.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2075820/header.jpg?t=1700319001",
        "rating": 3.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "334030",
        "title": "Epic Arena",
        "description": "Epic Arena is a free-to-play turn-based strategy game. Pick one of three completely different teams and outwit your opponent in epic back-and-forth matches. Flex your tactical muscles in time-limited Blitz mode matches or take your time in turn-by-turn duels.",
        "price": 6.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/334030/header.jpg?t=1447365210",
        "rating": 4.7,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1479370",
        "title": "Pixel Game Maker Series Werewolf Princess Kaguya",
        "description": "A stylish &amp; exciting action game! Journey through medieval Japan, rendered in beautiful pixel art, to reach the moon and defeat Mother Kaguya!",
        "price": 56.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1479370/header.jpg?t=1725245650",
        "rating": 4.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1784820",
        "title": "Master Of Squad",
        "description": "A new strategy game that will make you discover your inner strategist.",
        "price": 46.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1784820/header.jpg?t=1668188273",
        "rating": 3.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3098390",
        "title": "Spookstopia: Atomic Division",
        "description": "The main character finds himself in a dark abyss where darkness and light merge, creating a world of mysteries and dangers. In this intermediate dimension, he encounters demons, angels, and creatures that belong to neither world.",
        "price": 43.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3098390/47cc4b079546d523235282636ba18c980f0712d7/header.jpg?t=1763657115",
        "rating": 4.8,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2808780",
        "title": "OPERATION TEMPLE",
        "description": "You have to take on the role of a mercenary going on a dangerous mission, you are sent to an abandoned city to restore magical totems and destroy enemy invaders.",
        "price": 62.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2808780/header.jpg?t=1707935658",
        "rating": 3.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2731180",
        "title": "Blaster Multiplayer",
        "description": "Thrust into the fray of Blaster Multiplayer, a tactical third-person shooter where strategy meets intense combat.",
        "price": 29.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2731180/header.jpg?t=1712331386",
        "rating": 4.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1186670",
        "title": "Fateless",
        "description": "FPS game in which you defend Earth from monsters. You shoot the monsters with a double-barrel shotgun and other weapons and move through various buildings made of brick and stone. You make your way to the underground where the monsters came from and rid the planet of their presence.",
        "price": 31.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1186670/header.jpg?t=1582414845",
        "rating": 4.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "830470",
        "title": "MazeBot",
        "description": "“Awake! Your next cycle is close. Fulfill your purpose, do as you are told!”",
        "price": 49.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/830470/header.jpg?t=1606752862",
        "rating": 4.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "416790",
        "title": "The Metronomicon: Slay The Dance Floor",
        "description": "A Rhythm Role-Playing Game! Fight party crashing monsters with the power of music! Level your party and upgrade your gear while dancing to the beat of some groovin' tunes. Grab a friend and combine forces in all game modes in The Metronomicon: Slay the Dance Floor!",
        "price": 43.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/416790/header.jpg?t=1755709599",
        "rating": 3.9,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3740060",
        "title": "Hapless",
        "description": "This is a turret defense game.",
        "price": 18.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3740060/1a7418074c9102a4df434311b5fe6c9e8d36cb2e/header.jpg?t=1748518996",
        "rating": 3.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3854040",
        "title": "BRUTALISMUS: Dystopia",
        "description": "A short, atmospheric exploration game where brutalist architecture becomes the labyrinth of a decaying mind. Inspired by David Lynch's work, explore vast concrete spaces and unravel the story of an architect lost in his own creation.",
        "price": 12.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3854040/a989deeeb47caac9d071aac5495d7b879a787bc7/header.jpg?t=1762679841",
        "rating": 4.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2310500",
        "title": "Ortheo's Interdimensional Jam Session",
        "description": "Get lost in the musical madness of Ortheo's Interdimensional Jam Session. Groove to unique beats, create custom levels with drag &amp; drop or play-through charting, and share your creations with Gamebanana support. Experience trippy visuals, challenging gameplay, and endless fun.",
        "price": 45.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2310500/header.jpg?t=1705268733",
        "rating": 3.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2641000",
        "title": "Spider-Guy: Trapped in the Cheese Place",
        "description": "take the role of spider guy and escape the cheese place!",
        "price": 28.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2641000/header.jpg?t=1708553232",
        "rating": 3.7,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3797720",
        "title": "謎解き二十部屋",
        "description": "RPGツクールMZ製の謎解きゲームです。一部屋完結型（例外あり）の謎解きを20部屋分用意しました。 ホラー要素は一切無し、ただしストーリーもシナリオもありません、じっくり、のんびりと謎解きをお楽しみ下さい。 簡単な部屋はひらめきでクリア出来るでしょうが、難しい部屋はメモ等が必要になるかも知れません。 順調に進めば1～２時間位でクリア出来る…ハズ… ツクール製ならではの謎も用意しましたので、是非お楽しみ下さい。",
        "price": 47.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3797720/57f4211fe0757b943a5352f45bd4e5dd0427c49c/header.jpg?t=1752054974",
        "rating": 4.9,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1814060",
        "title": "Virus at Home",
        "description": "A narrative driven tower defense / arena shooter. Equal parts comedy and adrenaline pumping horror.",
        "price": 18.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1814060/header.jpg?t=1718012009",
        "rating": 4.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3297500",
        "title": "Carnegie",
        "description": "In Carnegie, players will recruit employees and expand their businesses by investing in real estate, producing goods, developing transport technology, and creating transport chains across the United States.",
        "price": 5.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3297500/header.jpg?t=1744191146",
        "rating": 3.9,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3413300",
        "title": "Room Escape: Open Doors",
        "description": "Escape from the rooms. Open the doors in the rooms. Look for keys and solve puzzles. Get to the roof of the skyscraper.",
        "price": 55.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3413300/header.jpg?t=1735721469",
        "rating": 4.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2689730",
        "title": "Dark and Deep Playtest",
        "description": "A very immersive and fantastic game that you must play to believe.",
        "price": 23.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2689730/header.jpg?t=1718029769",
        "rating": 3.8,
        "category": "Action",
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3215680",
        "title": "Who is Paul",
        "description": "Isaac, a failed detective, receives a mysterious letter that leads him to investigate a desolate and abandoned house in order to make ends meet. However, upon arrival, he realizes that instead of investigating, he must survive. To escape this house filled with dark secrets,",
        "price": 61.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3215680/header.jpg?t=1744050761",
        "rating": 4.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "672230",
        "title": "I fell from Grace",
        "description": "I fell from Grace is a retro style adventure game, that blends storytelling and puzzle solving in a branching narrative style. Can you solve the mystery of the strange gift that has cured your wife of terminal illness, but unleashes sinister events before it's too late?",
        "price": 22.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/672230/header.jpg?t=1753280032",
        "rating": 4.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1110050",
        "title": "Evan's Remains",
        "description": "Years after a boy genius named Evan disappears, a bizarre letter arrives. Evan wants a girl named Dysis to come find him. As Dysis, you’ll need to solve an intricate series of puzzles to unravel the entire mystery—and bring Evan home.",
        "price": 25.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1110050/header.jpg?t=1750953380",
        "rating": 3.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1679730",
        "title": "筠宝大冒险",
        "description": "这是一款键盘操作的小游戏，多分支，开放式结局，围绕筠宝展开的校园喜剧冒险",
        "price": 18.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1679730/header.jpg?t=1626332760",
        "rating": 3.7,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2213070",
        "title": "Seed of Pandora: Legend of the Gaia Tree",
        "description": "Join Bastien and his friends as they traverse across the continent of Pandora in this classic RPG adventure. Discover the many secrets of this solo-indie developed pixel world.",
        "price": 32.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2213070/header.jpg?t=1762376338",
        "rating": 3.5,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1312060",
        "title": "Zero-G Gunfight",
        "description": "Battle 1-3 friends in the fast-paced &amp; frantic arenas of Zero-G Gunfight. Pickup different guns that change how you move &amp; fight. Dodge enemy bullets &amp; avoid unique hazards as you strive to be the last one standing!",
        "price": 39.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1312060/header.jpg?t=1678817940",
        "rating": 4.5,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1225710",
        "title": "Escape The Manor",
        "description": "i didn't want to give to much away in the trailer or description as there is a good few surprises in store for you guys.",
        "price": 33.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1225710/header.jpg?t=1580227790",
        "rating": 4.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2745650",
        "title": "Hey! Here are some letters",
        "description": "A word based action-puzzle game.",
        "price": 52.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2745650/header.jpg?t=1709557125",
        "rating": 3.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1458550",
        "title": "Simulators2021",
        "description": "Include all kinds of simulation game play, you want to play the type is not not not, but has not been launched.",
        "price": 7.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1458550/header.jpg?t=1605522110",
        "rating": 3.9,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3491950",
        "title": "Food Truck Monopoly",
        "description": "Food Truck Monopoly is a simulation game where you step into the shoes of a food truck worker on a mission to manage a business. Navigate bustling city streets, take orders from demanding customers, cook up delicious meals under pressure, and keep your food truck rolling.",
        "price": 49.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3491950/e442cdb32eed67d5867750e2818740ad0da74c1d/header.jpg?t=1760119540",
        "rating": 3.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2418380",
        "title": "Finding Fate",
        "description": "A hidden object game following the journalist Fate, in her quest to uncover the truth and her own past.",
        "price": 40.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2418380/header.jpg?t=1686125211",
        "rating": 3.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2558620",
        "title": "Galvanized",
        "description": "A fast paced, movement focused FPS in a foreboding, post-apocalyptic setting.",
        "price": 40.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2558620/header.jpg?t=1750440312",
        "rating": 3.8,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1760420",
        "title": "ENOH",
        "description": "You confront the ghosts in order to break the spell of school resentment. The disappearance of the missing girls... Will he be able to contain all the Ghost in the school and restore peace to the school?",
        "price": 25.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1760420/header.jpg?t=1635347041",
        "rating": 4.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "715560",
        "title": "Eastshade",
        "description": "You are a traveling painter, exploring the island of Eastshade. Capture the world on canvas using your artist’s easel. Talk to the inhabitants to learn about their lives. Make friends and help those in need. Visit cities, scale summits, unearth mysteries, and discover forgotten places!",
        "price": 37.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/715560/header.jpg?t=1763513492",
        "rating": 4.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "690840",
        "title": "Martha Madison: Simple Machines Volume 1",
        "description": "Transform your room into a science lab and go bonkers with Martha Madison: Simple Machines Volume 1. Players, as virtual scientists, work alone or collaboratively with a partner to use screws, inclined planes and wedges to solve physics puzzles and challenges.",
        "price": 62.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/690840/header.jpg?t=1523044632",
        "rating": 4.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "849178",
        "title": "Shadow of the Tomb Raider: Definitive Edition",
        "description": "As Lara Croft races to save the world from a Maya apocalypse, she must become the Tomb Raider she is destined to be.",
        "price": 22.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/750920/header.jpg?t=1765239925",
        "rating": 3.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1288940",
        "title": "ARCHiTECTUS",
        "description": "ARCHiTECTUS is a sandbox game about planning, building, furnishing and exploring of constructions.",
        "price": 53.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1288940/header.jpg?t=1601732825",
        "rating": 3.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "375510",
        "title": "New kind of adventure",
        "description": "New kind of adventure is a 3D adventure game with RPG elements. Mary hides in a wardrobe after her parents had a fight. She falls asleep. When Mary awakes, she discovers that she is in a beautiful, magical world with giant strawberries and magical druids!With her new friend Aquarius, Mary must find a way back to the real world!",
        "price": 11.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/375510/header.jpg?t=1447375604",
        "rating": 4.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2921180",
        "title": "Homing Instinct",
        "description": "Please send a completely intoxicated person home safely.",
        "price": 31.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2921180/header.jpg?t=1746078319",
        "rating": 4.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2285640",
        "title": "Tales of Sintra: The Dark Vortex",
        "description": "Tales of Sintra is a VR action-adventure with sword, shield, and bow combat. Explore ancient ruins, solve puzzles, and face the Dark Vortex in this upgraded PCVR version with enhanced visuals.",
        "price": 15.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2285640/header.jpg?t=1752061568",
        "rating": 4.7,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2948750",
        "title": "Block Pieces - 3D Jigsaw Puzzle",
        "description": "Block Pieces is a 3D jigsaw puzzle, minimalist and relaxing experience. Exercise your skill in reassembling 3D models back to their original form, while listening to a relaxing soundtrack.",
        "price": 47.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2948750/header.jpg?t=1716918628",
        "rating": 4.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2251810",
        "title": "Hole in Won",
        "description": "Create the golf course by laying down tiles in the correct order. Play 100 handcrafted levels, create your own, or check out others in the Arcade.",
        "price": 58.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2251810/header.jpg?t=1673118464",
        "rating": 3.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3371770",
        "title": "Funguys Swarm",
        "description": "Funguys Swarm is a cartoony survivor bullet hell where the forest is on fire. Become a Funguy, arm yourself with forest-crafted weapons, and unleash some bonkers powers on the Fireking’s army. And maybe... just maybe, save the day if you’re skilled (or lucky) enough.",
        "price": 4.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3371770/c1539ae82b89e5bf7e003ad1bb9b32e03ba03a70/header_alt_assets_2.jpg?t=1766037378",
        "rating": 4.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2404170",
        "title": "Museum No.9",
        "description": "Massive artifact collection! Build your museum with extreme freedom! Visitor revenue depends on your route design, and whether you can achieve perfect profits is entirely up to you! Enjoy light rogue-style adventure exploration, and use different skill combinations to battle monsters every time!",
        "price": 6.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2404170/header.jpg?t=1739163324",
        "rating": 3.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1375300",
        "title": "POLAR",
        "description": "Are you a target? or not?The target mode, one of the polar game modes, brings a different perspective to survival.If you are a good player, you can survive in a minute without dying.",
        "price": 42.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1375300/header.jpg?t=1611732308",
        "rating": 3.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "370560",
        "title": "Geek Resort",
        "description": "The first tycoon game based on the geek universe!",
        "price": 39.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/370560/header.jpg?t=1453390388",
        "rating": 3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "4063660",
        "title": "Chronosurge: Echoes of the Void",
        "description": "Chronosurge Echoes of the Void is an intense roguelite survival game where you forge insane builds to resist infinite hordes of anomalies in a collapsing universe. Master the Chronosurge, adapt your strategy, and test your reflexes to survive the Void and etch your name onto the cosmic leaderboards.",
        "price": 42.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4063660/ea6f5a67aa8d7a19131701999c45035c89a06329/header.jpg?t=1760744268",
        "rating": 4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3976870",
        "title": "Rowen's Grand Adventure",
        "description": "A classic Point and Click Adventure with a low-stakes plot, and filled to the brim with British humour.",
        "price": 4.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3976870/5abf50ed00f78efe6a74ca43a0891f911d404a05/header.jpg?t=1759216844",
        "rating": 4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "867790",
        "title": "Aeroplanoui",
        "description": "Take to the skies to battle enemy spaceships, tanks, drones, UFO and eventually die.",
        "price": 57.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/867790/header.jpg?t=1541004363",
        "rating": 3.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1555110",
        "title": "Chasing Tails ~A Promise in the Snow~",
        "description": "Trying to get away from trouble, June moves to a small town... to find even more trouble! A yuri comedy/horror visual novel, featuring a haunted house, fox-girls, and GxG love ❤︎.",
        "price": 24.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1555110/2db9779e0a603a33a767deed85368715893793ed/header.jpg?t=1745849290",
        "rating": 4.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1871390",
        "title": "VSS - Virtual Streaming Software",
        "description": "Virtual Streaming Software or VSS is a Live2D model body tracker and mapper. Use it to animate your models is real-time using your webcam. No Setup required!",
        "price": 24.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1871390/header.jpg?t=1643202430",
        "rating": 3.8,
        "category": "Action",
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3050490",
        "title": "TIMEGAL HD-Remaster",
        "description": "Reika, the Time Gal, is warping onto Steam from 1985! Encounter dinosaurs, cavemen, giant robots, aliens, maniacally laughing villains, and more in this time-travelling, interactive-anime adventure!",
        "price": 35.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3050490/header.jpg?t=1744247989",
        "rating": 3.4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2997980",
        "title": "Natsu no Sagashimono ~What We Found That Summer~",
        "description": "Summer vacation is finally here, and the next few weeks promise to be anything but uneventful! Natsu has just 30 days to acclimate to life in the countryside, help the locals face their demons, find that special someone, and gain the self-confidence to return home with his head held high!",
        "price": 25.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2997980/header.jpg?t=1750844986",
        "rating": 4.2,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1420650",
        "title": "Touhou Bunkachou ～ Shoot the Bullet.",
        "description": "天狗と妖怪の日常を覗き見られる小劇場シューティング 妖怪の不思議で美しい弾幕を撮れ！撃て！",
        "price": 30.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1420650/header.jpg?t=1624069000",
        "rating": 4.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3358520",
        "title": "Hidden Cats of Mayan",
        "description": "In this charming hidden object game, search for over 100 playful cats concealed within stunning Mayan civilization scenes. Experience a relaxing adventure that perfectly blends feline charm with the mystique of Mayan culture.",
        "price": 33.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3358520/header.jpg?t=1741347324",
        "rating": 3.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1512170",
        "title": "Infected Town",
        "description": "You are a special purpose soldier and your goal is to destroy some settlement, which is inhabited by a bunch of sorcerers.",
        "price": 22.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1512170/header.jpg?t=1611951259",
        "rating": 4.9,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1555080",
        "title": "Sniper Ships: Shoot'em Up on Rails",
        "description": "Dodge bullets and click to destroy enemies with your sniper attack! This is a classic Shoot'em up mixed with Shooter on Rails mechanics! We challenge you to dodge all the shots and destroy all the enemies!",
        "price": 32.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1555080/header.jpg?t=1757937719",
        "rating": 3.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3528950",
        "title": "Fluffy Memories",
        "description": "Fluffy Memories is a cozy tile-matching memory game featuring a variety of cute and kinky furry characters who'd love to show off for you when you win a match!",
        "price": 17.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3528950/header.jpg?t=1750961289",
        "rating": 4.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "808450",
        "title": "BeeFender",
        "description": "An arcade-style shooter that challenges you not to defend yourself; DEFEND THE HIVE! Defend it from the birds, defend it from the insects, defend it from... oh, just play the game to find out. How long can you last against the onslaught? Can you break the online top-15 leaderboard?",
        "price": 39.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/808450/header.jpg?t=1533323597",
        "rating": 3.6,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1133260",
        "title": "Vole Complexity",
        "description": "VOLE COMPLEXITY is a top-down puzzle-game, which will boil your brain. Guide Charlie the vole through a lot of different mazes which are getting more and more complex. Move bunches of blockers, outwit plenty of pits and bring Charlie back home savley.",
        "price": 26.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1133260/header.jpg?t=1602606110",
        "rating": 3.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1605440",
        "title": "Ragdoll Madness",
        "description": "Ragdoll Madness, is a physics based game. Complete levels with your Physics based Character! You can create your own Map and Mods!",
        "price": 20.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1605440/header.jpg?t=1634415986",
        "rating": 3.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "3466680",
        "title": "Magical Girl Opal",
        "description": "Hikari Saitou was just a normal student,until one day, she was transformed into Magical Girl Opal! As a magical girl, it is her duty to fight the evil organization called Cynthia, and to protect Earth from being conquered.",
        "price": 21.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3466680/header.jpg?t=1752292807",
        "rating": 3.1,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "375500",
        "title": "The Deep Paths: Labyrinth Of Andokost",
        "description": "The Deep Paths: Labyrinth Of Andokost is a first-person, dungeon crawling RPG.",
        "price": 19.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/375500/header.jpg?t=1485843822",
        "rating": 3.5,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "914710",
        "title": "Cat Quest II",
        "description": "Open-world action-RPG in a fantasy realm of cats and dogs. Sequel to the award-winning original, CAT QUEST II lets you play solo or with a friend, as both a cat and dog! Quest in a world filled with magic, defeat monsters and collect loot in a catventure like never before!",
        "price": 43.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/914710/header.jpg?t=1760435512",
        "rating": 3.3,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "1952770",
        "title": "ConquestAreas",
        "description": "👉 Capture flags to earn points. The first team to reach 300 points wins! (team of 5 players)",
        "price": 20.990000000000002,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1952770/header.jpg?t=1654272099",
        "rating": 4,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2782210",
        "title": "Bill's Misfortune Playtest",
        "description": "A very immersive and fantastic game that you must play to believe.",
        "price": 12.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2782210/header.jpg?t=1725123871",
        "rating": 4.7,
        "category": "Action",
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2756570",
        "title": "Time Warp Infinite",
        "description": "Time Warp Infinite is a wild platforming couch party game for 1 to 4 players! Run and jump to kick your opponents off-screen in chaotic 10-second rounds, featuring a vast choice of stages and modifiers, or beat the clock in a huge single-player speedrunning campaign!",
        "price": 47.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2756570/header.jpg?t=1708706397",
        "rating": 5,
        "releaseDate": "2020-01-01"
    },
    {
        "id": "2874130",
        "title": "Berserk or Die",
        "description": "This is an action game in which players attempt to survive by defeating a number of enemies which appear from the left and right sides of the screen. Use a unique keyboard-banging control scheme for maximum dopamine! Go Berserk, or Die!",
        "price": 56.99,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2874130/69500850699a0738457f243974da7c19251b3572/header.jpg?t=1756035976",
        "rating": 4.4,
        "releaseDate": "2020-01-01"
    }
];
