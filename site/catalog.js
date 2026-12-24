// THE SHOP'S STOCK. Replace this file with a client's own list to re-shelve the whole shop.
// Each line is: English title | Japanese title | one-line premise
// fmt = book size in metres (w = cover width, h = height, t = thickness)

export const SHOP = { name: 'KOMADO', jp: 'コマ堂', tag: 'manga & books', currency: 'AED' };

const TANKO = { w: .113, h: .176, t: .0165, label: 'Tankobon, 11 × 18 cm' };
const B6 = { w: .128, h: .182, t: .0175, label: 'B6, 13 × 18 cm' };
const BUNKO = { w: .105, h: .149, t: .0155, label: 'Bunko, 10.5 × 15 cm' };
const A4 = { w: .21, h: .29, t: .021, label: 'A4 hardcover, 21 × 29 cm' };
const MAG = { w: .182, h: .257, t: .03, label: 'B5 magazine, 18 × 26 cm' };

export const SECTIONS = [
{ id: 'shonen', code: 'A', en: 'Shonen', jp: '少年', color: '#e5262b', fmt: TANKO, price: 38, label: 'Raiden Comics', long: 1.5, about: 'Action, rivals and big adventures',
list: `Thunder Parcel|雷の小包|A courier who can only deliver during lightning storms
Nine-Bell Ronin|九鈴の浪人|Each bell he carries is a promise he has not kept
Gutter Dragon|どぶ川の竜|A boy raises a dragon in the city storm drains
Hammerfall High|鉄槌高校|Blacksmithing is a contact sport at this school
Kite War|凧戦争|Rival islands settle everything with fighting kites
Zero Step|ゼロステップ|The fastest runner in town has lost his shadow
Salt Pirates|塩の海賊|Treasure hunters cross a sea that dried up
Oni Next Door|隣の鬼|The new neighbour has horns and a curfew
Ladder to Orion|オリオン梯子|One rung a day, all the way to the stars
Bento Brawlers|弁当乱闘|Lunch hour decides who runs the academy
The Last Lamplighter|最後の点灯夫|Night monsters fear one old trade
Magnet Boy Taro|磁石小僧|Everything metal follows him home
Steel Crane School|鋼鶴流|A failing dojo takes in a wanted thief
Moonlight Demolition|月光解体団|Ghost houses need a demolition crew
Red Scarf Express|赤襟特急|The night train that outruns demons
Seventh Whistle|七つ目の笛|Blow it six times and you still have one wish
Puppet Alley|人形横丁|Street fights fought entirely by marionettes
Wild Compass|荒ぶる羅針|It never points north, only to trouble
Stormglass|嵐硝子|Weather sold by the bottle, with side effects
Kaiju Lunch Club|怪獣昼食会|Five students feed what the army cannot beat
Bamboo Rocket|竹ロケット|A village tries to reach orbit on a budget
Echo Fist|残響拳|Every punch lands twice
Tomb of a Thousand Doors|千扉の墓|Ten friends, a thousand doors, one exit
Coin Samurai|銭侍|He fights for exactly what you can pay
Skywhale Harbor|空鯨の港|Whalers of the clouds go on strike
Firefly Division|蛍部隊|The smallest unit gets the darkest jobs
Iron Pancake|鉄のパンケーキ|A shield, a boy and a very odd legend
Tiger Mail|虎便|Letters delivered by a tiger with opinions
Ninefold Road|九重の道|A pilgrimage where every town is a duel
Glass Cannon Kid|硝子の大砲|Huge power, terrible bones
Jumping Ghost Port|跳霊港|Sailors who died still want their shift
Dust Kings|砂塵の王|Desert gangs race for the last river` },

{ id: 'seinen', code: 'B', en: 'Seinen', jp: '青年', color: '#1d3557', fmt: B6, price: 48, label: 'Kuroi Press', long: 1, about: 'Grown-up drama, crime and big ideas',
list: `The Night Auditor|夜の監査人|He balances the books of men about to vanish
Concrete Orchard|コンクリート果樹園|Farming the rooftops of an abandoned estate
Low Tide Inspector|干潮の刑事|Cases only the lowest tides reveal
Paper Wolves|紙の狼|Forgers hunted by the thing they forged
Fourteen Bridges|十四の橋|One river, one winter, fourteen strangers
The Elevator Repairman|昇降機技師|Some floors are not on the plan
A Quiet Demolition|静かな解体|A family takes its house apart room by room
Smoke Ledger|煙の帳簿|The cleanest accountant in a dirty port
Hotel Meridian 404|ホテル子午線404|The guest who has never checked out
The Cartographer's Debt|地図師の借り|He drew a border and it became real
Winter Kennel|冬の犬舎|Sled dogs, frostbite and an old grudge
Broken Ferris|壊れた観覧車|A closed theme park keeps one light on
Salaryman in the Snow|雪中の会社員|He missed the last train on purpose
Rust and Rosary|錆と数珠|A monk restores cars that killed someone
The Third Shift|第三勤務|What the factory makes after midnight
Bone China|骨の器|A potter, a murder and a perfect glaze
Lighthouse Tax|灯台税|Collecting money at the edge of the world
Kilometer Zero|起点|A trucker drives back through his own life
Ashtray Philosophers|灰皿哲学者|Four regulars solve nothing, beautifully
Undertow Street|引き波通り|The harbour district refuses to be sold
The Umbrella Thief|傘泥棒|He only steals what people forget
Long Division|割り算|A maths teacher counts what the war left
Crow Republic|烏共和国|City birds elect a human president` },

{ id: 'fantasy', code: 'C', en: 'Fantasy & Isekai', jp: '異世界', color: '#6a3fa0', fmt: B6, price: 45, label: 'Gatefold', long: 1, about: 'Other worlds, guilds and quiet magic',
list: `My Landlord Is a Dungeon|大家は迷宮|Rent goes up whenever heroes break things
Reborn as the Town Bell|鐘に転生|He cannot move, but everyone listens
The Hero's Tax Return|勇者の確定申告|Slaying demons is deductible, up to a point
Mushroom Witch Logistics|茸魔女物流|Potions delivered cold, on time
Second-Hand Excalibur|中古の聖剣|The sword works. The warranty does not
Slow Boat to the Demon King|魔王行き鈍行|Nobody on board is in a hurry
Clockwork Familiar|歯車の使い魔|A wizard who builds what others summon
The Goblin Notary|小鬼公証人|Every treaty needs one honest goblin
Level One Forever|永遠のレベル1|He never grows, so he had to get clever
Garden of Sleeping Knights|眠れる騎士の庭|She waters statues that used to be an army
The Dragon's Librarian|竜の司書|Late fees are paid in fire
Portal Office Hours|異門受付時間|Please take a number for the next world
Saint of Small Repairs|小修理の聖女|Miracles for roofs, boots and broken hearts
Map of the Moving Forest|動く森の地図|Out of date the moment it is drawn
Kingdom on a Turtle|亀の背の王国|Foreign policy depends on where it walks
The Ninth Apprentice|九番目の弟子|The other eight are still in the walls
Candle Mage|蝋燭の魔術師|His power lasts exactly one candle
Retired Villainess Farm|元悪役令嬢農園|Turnips are more loyal than princes
Rune Mechanic|符文整備士|She fixes flying ships by candlelight
A Tavern Between Worlds|世界の間の酒場|No swords past the coat rack` },

{ id: 'lightnovel', code: 'D', en: 'Light Novels', jp: 'ライトノベル', color: '#0077a8', fmt: BUNKO, price: 32, label: 'Hoshi Bunko', long: .8, about: 'Illustrated pocket novels',
list: `I Rented a Room and It Came With a Prophecy|予言つき物件|The deposit was suspiciously low
The Vending Machine That Knew My Name|名を知る自販機|It also knows what happens on Friday
Class 2-B Is Missing From the Map|地図にない二年B組|Thirty students, no school
Seven Days as the Rain God's Intern|雨神の見習い七日間|Unpaid, and very wet
My Rival Writes Love Letters for a Living|恋文代筆の宿敵|And he is better at mine than I am
The Prince Who Collected Echoes|残響を集める王子|One jar is never to be opened
Midnight Library Card|真夜中の図書カード|Borrow a life, return it by dawn
A Spy Among the Cooking Club|料理部の間諜|Her cover is perfect, her curry is not
The Swordsman Who Could Not Say No|断れない剣士|He now has eleven quests and a cat
Station Master of the Afterlife|あの世の駅長|Mind the gap
The Girl Who Debugged Heaven|天国をデバッグ|Somebody left a test account running
How to Lose a Duel Politely|丁寧な負け方|A diplomat's guide to staying alive
Frost Academy Correspondence|霜の学園通信|Told entirely in letters that never thaw
Parallel Convenience Store|並行コンビニ|Open 25 hours
Ghostwriter for a Real Ghost|幽霊の代筆者|He has notes on every chapter
The Alchemist's Subscription Box|錬金術師の定期便|This month: something with teeth
Second Year, Third Moon|二年目の三つ目の月|Only she can see the extra one
We Accidentally Elected a Cat|猫を選んでしまった|Approval ratings have never been higher` },

{ id: 'sports', code: 'E', en: 'Sports', jp: 'スポーツ', color: '#f07b05', fmt: TANKO, price: 38, label: 'Raiden Comics', long: 1.2, about: 'Teams, tournaments and training arcs',
list: `Backspin Republic|逆回転共和国|A table tennis club with no table
Left Lane Hero|左レーンの英雄|A swimmer afraid of the deep end
Keeper of Goal Zero|無失点の守護者|She has not conceded since the accident
Mountain Relay|山の駅伝|Ten runners, one sash, a very steep hill
Curling Blood|熱血カーリング|The slowest, angriest sport on ice
The Fourth Set|第四セット|Volleyball at the smallest school in Japan
Rooftop Hoops|屋上バスケ|One basket, no fence, no fear
Sumo Kindergarten|相撲幼稚園|A retired champion's toughest class yet
Pedal Storm|ペダル嵐|Bike messengers enter the national tour
Dead Ball Specialist|止まった球の職人|He only plays when play has stopped
Archer in the Fog|霧の射手|She hears the target
Second Wind|二度目の風|A marathon team aged sixty and over
Judo by Mail|通信柔道|He learned everything from a pamphlet
Skate the Harbor|港を滑れ|Cranes, containers and one perfect line
Shogi Boxing Blues|将棋拳闘哀歌|Three minutes of moves, three of punches
Rope Skip Dynasty|縄跳び王朝|Double Dutch with royal bloodlines
Net Gain|ネットゲイン|A badminton prodigy hired to lose
Climb Kurohime|黒姫を登れ|The wall no school team has topped` },

{ id: 'scifi', code: 'F', en: 'Sci-fi & Mecha', jp: 'SF・ロボット', color: '#007f86', fmt: B6, price: 45, label: 'Orbit Line', long: 1, about: 'Robots, space crews and strange futures',
list: `Orbital Laundry|軌道洗濯船|Washing uniforms for both sides of a war
Unit 12 Is Crying|十二号機が泣いている|The pilot swears it is not a malfunction
Rustbucket Cavalry|鉄屑騎兵隊|Scrapyard robots against a clean army
The Moon Has Tenants|月の店子|And they have formed a union
Antenna Girls|アンテナ少女|They receive tomorrow's radio
Gravity Is Optional|重力は任意|A sky city argues about falling
Copper Leviathan|銅の巨獣|A walking fortress with a crew of six
Low Orbit Noodles|低軌道麺|Soup dumplings at 400 kilometres
Machine Funeral|機械葬|Someone has to say goodbye to robots
Signal from Shelf 9|九番棚の信号|A warehouse AI wants to go outside
The Tin Cosmonaut|ブリキの宇宙飛行士|Launched in 1961, still reporting in
Hangar Cats|格納庫の猫|The real chain of command
Colony Bus Line 7|植民地バス七号線|Last stop: a planet no one asked for
Glacier Engine|氷河機関|The train that keeps the ice age out
Pilot Without a Hand|隻手の操縦士|Her machine learned to be the other one
Neon Fishermen|ネオン漁師|Trawling the net for lost memories
Terraform Diary|地球化日誌|Year 1: dust. Year 2: argument
Quiet Protocol|静寂規約|Speak aloud and the drones wake up` },

{ id: 'historical', code: 'G', en: 'Historical', jp: '歴史・時代', color: '#8a4b1f', fmt: B6, price: 48, label: 'Kuroi Press', long: 1, about: 'Samurai, merchants and lost cities',
list: `The Indigo Dyer's War|藍染戦記|The colour both armies would kill for
Sword of the Rice Tax|年貢の剣|A collector who eats only what he collects
Edo Night Kitchen|江戸の夜台所|Fires, firemen and buckwheat noodles
Caravan of Mirrors|鏡の隊商|Silk Road traders with one cursed crate
The Shogun's Clockmaker|将軍の時計師|He is asked to make a longer day
Seven Kimono for a Spy|間諜の七つの着物|Each one hides a different woman
Snow over Hakodate|函館の雪|The last stand, seen by a photographer
Ink of the Heretic|異端の墨|A printer, a banned book, a long road
The Whale Road|鯨の道|Coastal hunters in the age of black ships
Pearl Divers of Ago|英虞の真珠海女|Three sisters and a dangerous depth
Gunpowder Tea|火薬茶|Smugglers find a better business
A Falcon for the Khan|汗の鷹|The gift that must arrive alive
Paper Castle|紙の城|An architect bluffs an entire siege
The Bridge Builders' Guild|橋大工衆|They will not build for the winning side
Lantern Census|提灯人別帳|Counting a city that burns every winter
The Blind Cartwright|盲目の車大工|He knows every road by its sound
Dogs of the Garrison|守備隊の犬|Told by the only honest soldiers
Tide Merchant|潮の商人|He sells tomorrow's weather to captains` },

{ id: 'horror', code: 'H', en: 'Horror & Mystery', jp: 'ホラー・ミステリー', color: '#23232b', fmt: B6, price: 45, label: 'Midnight Shelf', long: .7, about: 'Hauntings, puzzles and bad stairwells',
list: `The Stairwell Counts Back|階段が数え返す|There were twelve steps this morning
Teeth in the Garden|庭の歯|They come up every spring
Room for One More|もう一人分|The bus is always almost full
Dollmaker's Winter|人形師の冬|Orders keep arriving for his dead wife
A Face for Every Drawer|引き出しごとの顔|The antique cabinet came unlocked
Wet Footprints|濡れた足跡|They lead in. They never lead out
The Well Speaks Softly|井戸は囁く|Lean closer, it says
Detective of Closed Rooms|密室の探偵|She has not left hers in nine years
Hello from Behind|うしろからこんにちは|A phone game no one remembers installing
Black Umbrella Village|黒傘村|It has not rained in forty years
The Thirteenth Student|十三人目の生徒|The register says twelve
Mother's Other Voice|母のもう一つの声|It calls from the wrong room
The Lost Property Office|遺失物取扱所|Somebody has handed in a shadow
Moth Hour|蛾の刻|Leave one light on. Only one
Poison Cabinet Letters|毒棚の手紙|A pharmacist solves crimes by smell
Salt on the Sill|窓辺の塩|Never sweep it up
The Man in the Margin|余白の男|He appears between the panels
Case of the Silent Piano|沈黙のピアノ事件|One key has never been heard` },

{ id: 'slice', code: 'J', en: 'Slice of Life & Comedy', jp: '日常・コメディ', color: '#f2b705', fmt: TANKO, price: 38, label: 'Sunny Side', long: .9, about: 'Small days, good friends, big laughs',
list: `Laundry Day Club|洗濯日和部|They meet when the weather allows
Two Umbrellas, One Bus Stop|二本の傘とバス停|The bus is late every single chapter
My Grandmother's Arcade|祖母のゲーセン|High score: still hers
Balcony Tomatoes|ベランダのトマト|Four flats, one vine, much gossip
The Slow Elevator|遅いエレベーター|A whole romance in eleven floors
Office Plant Diary|観葉植物日記|Narrated by the ficus
Left Sock Society|左の靴下会|Someone has to look for them
Goldfish Roommate|金魚の同居人|He is a better listener than most
Sunday Is Closed|日曜定休|A shopkeeper learns to do nothing
The Tall Girl's Guide to Doorways|背高女子の扉案内|Duck. No, lower
Corner Seat Regulars|角席の常連|A cafe where nobody orders the same twice
Twins at Half Price|双子は半額|A bakery promotion gone wrong
Mr Kuma's Paper Route|熊さんの新聞配達|A very large man, a very small bike
Rainy Season Radio|梅雨ラジオ|Two listeners, one of them a frog
Napping Permitted|昼寝可|The best school club ever founded
Uncle's Impossible Van|叔父の無理な車|It starts if you compliment it
Neighbourhood Watch Cat|町内見張り猫|Nothing escapes him, except mice
Letters to the Lost Kite|迷子の凧へ|A small town answers all of them` },

{ id: 'food', code: 'K', en: 'Food & Work', jp: 'グルメ・お仕事', color: '#d1495b', fmt: B6, price: 42, label: 'Sunny Side', long: .9, about: 'Kitchens, trades and working people',
list: `Broth at Midnight|真夜中の出汁|One pot, simmering for thirty years
Knife Sharpener Yuki|研ぎ師ユキ|She can tell your story from the blade
The Omelette Trials|玉子焼き裁判|Settle it in the pan
Ramen for the Undecided|迷える人のラーメン|The menu has one item. Choose
Station Bento Detective|駅弁探偵|Every region hides a clue under the rice
Pickle Cellar Inheritance|漬物蔵の遺産|He wanted the house. He got the jars
The Honest Fishmonger|正直な魚屋|He talks customers out of buying
Sourdough Monastery|天然酵母修道院|A vow of silence, a very loud oven
Night Shift Florist|夜勤の花屋|Who buys lilies at 3 a.m.?
Tea for a Difficult Guest|難客のお茶|Hospitality as a martial art
The Last Cobbler on Fifth|五番街の靴直し|Every sole has a chapter
Curry Without Borders|国境なきカレー|A food truck and forty countries
Apprentice Tofu|見習い豆腐|Up at two, humbled by three
Crane Operator's Lunch|クレーン技師の昼食|The best view, the worst microwave
Sugar Architect|砂糖の建築家|Wedding cakes that obey building codes
Dumpling Census|餃子国勢調査|Counting every fold in the city
The Glass Blower's Daughter|硝子職人の娘|She breaks more than she makes, for now
Harvest Clerk|収穫係|Spreadsheets versus rice fields` },

{ id: 'shojo', code: 'L', en: 'Shojo', jp: '少女', color: '#ef5a9d', fmt: TANKO, price: 38, label: 'Petal Comics', long: .9, about: 'Romance, friendship and first times',
list: `Letters in the Shoe Locker|下駄箱の手紙|All of them delivered to the wrong girl
Violin After Rain|雨上がりのバイオリン|He only plays when the roof leaks
The Boy with a Paper Heart|紙の心の少年|Handle with care, says the note
Peony and the Prefect|牡丹と風紀委員|Rule 14 forbids holding hands
Moonlit Homework|月夜の宿題|A tutor who appears after dark
Pinky Promise Bureau|指切り局|They enforce every single one
Strawberry Parallel|苺の平行線|Same boy, two worlds, two answers
Ribbon Fencer|リボンの剣士|En garde, and also good morning
Our Balcony Constellation|二人のベランダ星座|Neighbours who share one telescope
Cinderella Works Nights|夜勤のシンデレラ|The slipper is a steel-toe boot
The Quietest Confession|いちばん静かな告白|He said it. The train passed
Hana Declines the Prince|花、王子を断る|Politely, then with a chair
Camellia Dormitory|椿寮|Six girls and one shared mirror
A Waltz in Gym Shoes|体育館靴のワルツ|The ball was moved indoors
First Snow Ticket|初雪切符|Good for one ride with anyone
Kiss Me by Semaphore|手旗信号の恋|Two lighthouses, one sea
The Florist's Alibi|花屋のアリバイ|She was with him. Obviously
Half a Love Song|恋歌の半分|He has the other verse` },

{ id: 'josei', code: 'M', en: 'Josei', jp: '女性', color: '#a23b72', fmt: B6, price: 45, label: 'Petal Comics', long: .7, about: 'Love, work and life after school',
list: `Thirty-One and Unpacking|三十一歳、荷ほどき|New flat, old boxes
The Divorce Garden|離婚の庭|They split everything except the roses
Coffee with My Ex-Manager|元上司とコーヒー|The meeting that ran for a year
Perfume Number None|香水番号なし|A nose who cannot smell love
The Seamstress Upstairs|二階の仕立て屋|She alters more than dresses
Late Train Etiquette|終電の作法|Strangers, twice a week, one bench
A Room Facing North|北向きの部屋|Good light for painting, bad for sleeping
Not Your Muse|あなたの女神じゃない|The model picks up the brush
Weekday Mermaid|平日の人魚|Weekends she is an accountant
The Bridesmaid Contract|付添人契約|Professional, discreet, falling in love
Two Keys, One Door|二つの鍵|A flat-share agreement with clauses
Salt, Sugar, Saturday|塩と砂糖と土曜日|Recipes for after a break-up
The Understudy|代役|Opening night, wrong leading man
Soft Launch|ソフトローンチ|A chef, a critic and a leaking ceiling
Winter Coat, Summer Heart|冬のコート夏の心|She packed for the wrong season
Everything but the Piano|ピアノ以外の全部|What he left when he moved out
Middle Seat|真ん中の席|Fourteen hours to Lisbon
House of Borrowed Books|借りた本の家|Each one has a note inside` },

{ id: 'kids', code: 'N', en: 'Kids & Family', jp: 'こども', color: '#2f9e44', fmt: TANKO, price: 29, label: 'Pocopoco', long: .8, about: 'First manga and read-together stories',
list: `Mochi the Moon Rabbit|月うさぎモチ|She has lost the moon again
Captain Radish|だいこん船長|The bravest vegetable afloat
Puddle Detective Pon|水たまり探偵ポン|Splash first, ask later
The Bear Who Baked|パンやきグマ|Everyone wants the last bun
Tiny Robot, Big Nap|ちびロボのおひるね|Shhh. Charging
Whoops the Wizard|うっかり魔法使い|The hat was a frog. Now it is two
Pocket Dinosaur|ポケット恐竜|He fits, mostly
Sleepy Train Adventures|ねむねむ電車|All aboard for Pillow Hill
Penguin Post Office|ペンギン郵便局|Letters may arrive cold
Cloud Shepherd Mimi|雲ひつじのミミ|One of the sheep is raining
The Brave Little Teapot|勇者きゅうす|Short, stout and fearless
Nori and the Giant Sock|のりと巨大くつした|Whose foot is it?` },

{ id: 'art', code: 'P', en: 'Art Books', jp: '画集', color: '#5c6b73', fmt: A4, price: 165, label: 'Studio Komado', long: .12, about: 'Illustration, design and drawing guides',
list: `Skies We Painted|描いた空|Background art from forty invented films
Ink & Thunder|墨と雷|Action pages at original size
The Colour of Alleys|路地の色|Night streets in watercolour
Machines That Never Were|存在しない機械|Cutaway drawings of imaginary robots
How to Draw Wind|風の描き方|Hair, cloth, leaves and rain
Kitchen Light|台所の光|Food illustration, step by step
Hands: A Workbook|手の練習帳|Two hundred poses to copy
Costume Atlas|衣装図鑑|Uniforms, armour and kimono
Panels Without Words|台詞のないコマ|Silent storytelling, page by page
Forest Spirits Sketchbook|森の精霊画帖|Creatures in pencil and gouache
City Perspective|都市の遠近法|One, two and three points
The Screentone Book|スクリーントーンの本|Dots, lines and gradients
Portraits of Nobody|誰でもない肖像|Faces from imagination
Sea Palette|海のパレット|Sixty studies of one coast` },

{ id: 'mags', code: 'R', en: 'Magazines', jp: '雑誌', color: '#c1121f', fmt: MAG, price: 24, label: 'Komado Weekly', long: .05, about: 'Weekly and monthly anthologies',
list: `Weekly Raiden|週刊ライデン|Twenty-one series, every Monday
Monthly Petal|月刊ペタル|Romance, with a free sticker sheet
Orbit Quarterly|季刊オービット|Hard sci-fi in a soft cover
Midnight Shelf Special|真夜中の棚増刊|The summer ghost story issue
Sunny Side Monthly|月刊サニーサイド|Four-panel comics and recipes
Gatefold Extra|ゲートフォールド増刊|New isekai one-shots
Kuroi|黒い|Long-form drama for adults
Draw! Magazine|描け!|Tools, tips and reader pages
Pocopoco Junior|ぽこぽこジュニア|Puzzles, stories, a paper crown
Figure Notes|フィギュア手帖|Paint, pose and photograph` }
];

const SUR = 'Asagiri,Kurosame,Tachikaze,Minegishi,Odawara,Hoshinami,Shirogane,Yukimura,Amagase,Kazehaya,Ubukata,Natsuhara,Torigoe,Isurugi,Fukamachi,Hinokuma,Sazanami,Kitamori,Mizushiro,Akatsuki'.split(',');
const GIV = 'Ren,Sayo,Towa,Mio,Haruto,Kei,Nagi,Ichika,Sora,Ruri,Jun,Chihaya,Itsuki,Aoi,Makoto,Yuzu,Shin,Tsubame,Riku,Koto'.split(',');

export function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// These eight get an island end to themselves, every volume facing out.
export const FEATURED = ['Thunder Parcel', 'Unit 12 Is Crying', "The Indigo Dyer's War", 'Broth at Midnight', 'Backspin Republic', 'Moth Hour', "My Grandmother's Arcade", 'Violin After Rain'];

export const SERIES = [];
for (const s of SECTIONS) {
  s.series = [];
  s.list.trim().split('\n').forEach((line, i) => {
    const [en, jp, hook] = line.split('|');
    const id = SERIES.length, r = rng(id * 7919 + 13);
    const vols = Math.max(FEATURED.includes(en) ? 18 : 1, Math.round((3 + Math.pow(r(), 1.7) * 30) * s.long));
    const o = { id, en, jp, hook, sec: s, vols, done: r() < .4,
      author: SUR[(id * 7 + (r() * 5 | 0)) % 20] + ' ' + GIV[(id * 3 + (r() * 9 | 0)) % 20],
      price: s.price + (r() < .25 ? 4 : 0), spots: [] };
    s.series.push(o); SERIES.push(o);
  });
}
export const byId = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
export const boxPrice = s => Math.round(s.price * s.vols * .85);
