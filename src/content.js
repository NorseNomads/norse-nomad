import { withReadingHelp } from './reading-help.js';
import { odinFeature } from './odin-feature.js';
import { fenrirFeature } from './fenrir-feature.js';
import { mythologyEnrichment } from './mythology-enrichment.js';
import { historyEnrichment } from './history-enrichment.js';
import { runesEnrichment } from './runes-enrichment.js';
import { sagasEnrichment } from './sagas-enrichment.js';
const coreArticles=[
{
category:"mythology",slug:"odin-wanderer-king-seeker",tag:"ODIN",title:"Odin — Wanderer, King, Seeker",
summary:"A restless wanderer who sacrifices an eye, gathers news through his ravens, and risks everything for knowledge.",
sections:[
["The god who keeps searching","Odin is not simply a war god or a king of the gods. In surviving Norse sources he is restless, deceptive, learned, dangerous, and willing to pay terrible prices for knowledge. He sacrifices an eye for wisdom, hangs on the world tree to gain runes, and repeatedly wanders in disguise among gods and humans."],
["Poetry, death, and power","Odin is closely tied to elite warrior culture, the dead, prophecy, poetry, and ecstatic forms of knowledge. Valhalla belongs to him, yet not every fallen warrior goes there. His ravens Huginn and Muninn and wolves Geri and Freki reinforce the image of a ruler whose power depends on information, memory, and the battlefield."],
["What the sources leave uncertain","Most detailed literary accounts were written down after Scandinavia had largely converted to Christianity. That does not make them useless, but it does mean that mythology, poetic convention, regional traditions, and later interpretation must be separated carefully."]
],
sources:["Poetic Edda","Snorri Sturluson, Prose Edda","Hávamál"]
},
{
category:"mythology",slug:"thor-defender-of-gods-and-humans",tag:"THOR",title:"Thor — Defender of Gods and Humans",
summary:"Mjölnir, battles with giants, and a protector widely honored across the Norse world.",
sections:[
["A god of force and protection","Thor is the red-bearded thunder god who repeatedly confronts giants and threats to the ordered world. His hammer Mjölnir is both a weapon and a sacred object, associated with protection, blessing, and consecration."],
["More than a comic strongman","The surviving stories often give Thor blunt humor and an enormous appetite, but archaeology suggests his importance was serious. Hammer amulets became common in parts of Scandinavia during the conversion period, likely as visible statements of religious identity."],
["The final enemy","At Ragnarök, Thor kills the world-serpent Jörmungandr but survives only nine steps before dying from its venom. The story captures a recurring Norse theme: victory does not guarantee survival."]
],
sources:["Poetic Edda","Prose Edda","Viking-Age Mjölnir amulets"]
},
{
category:"mythology",slug:"ragnarok-doom-of-the-gods",tag:"RAGNARÖK",title:"Ragnarök — The Doom of the Gods",
summary:"A terrible winter and a final battle bring the deaths of many gods. Afterward, the world returns.",
sections:[
["The breaking of the world","Ragnarök is not merely a final battle. It is a sequence of disasters: social collapse, monstrous enemies breaking free, cosmic instability, fire, flooding, and the deaths of major gods."],
["The gods know what is coming","The tragedy is sharpened by foreknowledge. Odin seeks wisdom even though he cannot fully escape fate. Thor defeats Jörmungandr but dies. Freyr faces Surtr without the sword he once gave away. Tyr and Garm kill one another."],
["After destruction","The sources also describe survival and renewal. The earth rises green from the sea, some gods remain or return, and two human survivors continue the human line. Ragnarök therefore combines doom with continuity rather than presenting simple annihilation."]
],
sources:["Völuspá","Vafþrúðnismál","Prose Edda"]
},
{
category:"mythology",slug:"yggdrasil-and-the-nine-worlds",tag:"COSMOS",title:"Yggdrasil and the Nine Worlds",
summary:"Yggdrasil, the world tree connects places in Norse mythology, but the old texts do not give us one complete map.",
sections:[
["Yggdrasil, the world tree","Yggdrasil is the great tree in Norse cosmology. The gods meet near it, wells lie beneath its roots, and animals live around it. The tree is also harmed as Ragnarök approaches."],
["Were there really nine worlds?","The number nine appears often in Norse myths. But no surviving text gives one complete map naming all nine worlds. Modern maps can help explain the stories, as long as we remember that they are modern designs."],
["How the worlds connect","Norse cosmology describes places connected by journeys, family ties, and stories. It does not give us a single agreed map. Stories connect Asgard, Midgard, Jötunheim, Hel, and other places, but their locations do not always fit together in the same way."]
],
sources:["Völuspá","Grímnismál","Prose Edda"]
},
{
category:"history",slug:"longships-and-seafaring",tag:"SHIPS",title:"Longships and Seafaring",
summary:"Ships built with overlapping wooden planks carried people on journeys, trading trips, and raids.",
sections:[
["Built for the North Atlantic world","Norse shipbuilders used overlapping planks fastened in a clinker-built hull. The result was strong, comparatively light, and flexible enough for demanding coastal and open-water travel."],
["Not every Viking ship was a longship","Warships attract attention, but cargo vessels such as knarrs were equally important. Different hull forms supported raiding, trade, migration, fishing, and long-distance colonization."],
["Technology and opportunity","Ships did not cause the Viking Age by themselves, but they made fast movement across coasts and river systems possible. They connected Scandinavia to Britain, Ireland, Francia, the Baltic, Rus, Iceland, Greenland, and beyond."]
],
sources:["Oseberg ship","Gokstad ship","Skuldelev ships"]
},
{
category:"history",slug:"farms-families-and-work",tag:"DAILY LIFE",title:"Farms, Families, and Work",
summary:"Most Norse people spent far more time farming and making things than raiding.",
sections:[
["Life beyond the raid","The popular image of the Viking warrior represents only a fraction of Norse society. Most households grew crops, raised animals, fished, made cloth, worked wood and metal, and stored food for winter."],
["The household mattered","A farm was an economic unit as much as a home. Family relationships affected who inherited property, who helped whom, and what rights and duties a person had. Enslaved people were also part of many households and economies, a fact that some modern retellings leave out."],
["Regional differences","Life in Denmark was not identical to life in northern Norway, Iceland, or Greenland. Climate, land quality, trade access, and political organization created major differences across the Norse world."]
],
sources:["Archaeological farmsteads","Icelandic law codes","Household finds from Viking-Age Scandinavia"]
},
{
category:"history",slug:"trade-from-baghdad-to-dublin",tag:"TRADE",title:"Trade from Baghdad to Dublin",
summary:"Silver, silk, furs, glass, weapons, and enslaved people moved through enormous networks.",
sections:[
["A connected world","Norse merchants and travelers were part of trade systems stretching from the North Atlantic to the Islamic world. Scandinavian hoards contain large quantities of Arabic silver dirhams, showing how far economic connections reached."],
["Ports and river routes","Trading places such as Birka, Hedeby, Ribe, and Kaupang linked regional exchange to long-distance networks. Eastward travelers followed rivers toward the Black Sea and Caspian regions, while western routes reached Britain, Ireland, Francia, and the Atlantic islands."],
["Trade had a dark side","The routes used to carry valuable goods and everyday supplies also carried enslaved people. Captivity, sale, and forced labor were significant parts of Viking-Age warfare and commerce."]
],
sources:["Arabic dirham hoards","Birka archaeology","Hedeby archaeology"]
},
{
category:"history",slug:"greenland-vinland-and-the-west",tag:"WEST",title:"Greenland, Vinland, and the West",
summary:"The sagas describe voyages to North America. Excavated buildings and objects show that Norse people reached it.",
sections:[
["Across the Atlantic","Norse settlers established communities in Iceland and Greenland before voyages reached the North American coast. The sagas preserve competing accounts involving Leif Erikson and other explorers."],
["What archaeology confirms","The site at L'Anse aux Meadows in Newfoundland provides direct archaeological evidence of a Norse presence in North America around the year 1000. Buildings and artifacts connect the site unmistakably with Norse construction and activity."],
["What remains uncertain","Vinland was probably a broader region than a single settlement. The exact locations of places named in the sagas and the scale or duration of additional Norse activity remain debated."]
],
sources:["L'Anse aux Meadows","Saga of the Greenlanders","Saga of Erik the Red"]
},
{
category:"runes",slug:"elder-futhark",tag:"ELDER FUTHARK",title:"Elder Futhark",
summary:"The older 24-rune system used before the Viking Age.",
sections:[
["The earlier runic row","Elder Futhark is the name modern scholars give the 24-character runic alphabet used broadly from the early centuries CE into the early medieval period. Its name comes from the first six rune values: f, u, th, a, r, k."],
["Writing before the Vikings","Because Elder Futhark predates the Viking Age, using it as the default alphabet for Viking-Age Old Norse is historically misleading. By the Viking Age, Younger Futhark had become dominant in Scandinavia."],
["What survives","Elder Futhark appears on weapons, jewelry, tools, stones, and other objects. Some inscriptions are clear names or words; others remain disputed because the texts are short, damaged, or hard to understand in the original language."]
],
sources:["Kylver Stone","Vimose inscriptions","Early Germanic runic finds"]
},
{
category:"runes",slug:"younger-futhark",tag:"YOUNGER FUTHARK",title:"Younger Futhark",
summary:"The 16-rune writing system most closely associated with Viking-Age Scandinavia.",
sections:[
["Fewer symbols, more sounds","Younger Futhark reduced the older runic row to sixteen characters even while the spoken language contained more sound distinctions. As a result, individual runes could represent several related sounds."],
["The Viking-Age alphabet","This is the runic system most strongly associated with Viking-Age Scandinavia. Variants include long-branch and short-twig forms, and local practice could differ."],
["Reading requires context","Runic transliteration is not simple one-to-one letter substitution. Spelling habits, sound changes, word division, damaged surfaces, and local writing habits all affect interpretation."]
],
sources:["Viking-Age runestones","Jelling stones","Scandinavian runic corpora"]
},
{
category:"runes",slug:"how-runic-inscriptions-work",tag:"INSCRIPTIONS",title:"How Runic Inscriptions Work",
summary:"Direction, spelling, carving habits, damage, and the detective work behind reading runes.",
sections:[
["Carving is not printing","Runes were cut into wood, bone, stone, metal, and other materials. The medium shaped the appearance of the letters, and carvers did not always follow one standardized spelling system."],
["Transliteration comes first","Scholars usually begin by identifying rune forms and transliterating them into Latin letters. Only after that comes linguistic interpretation and translation."],
["Uncertainty is normal","A missing edge, weathered stroke, unusual spelling, or ambiguous rune can change a reading. Responsible editions mark uncertain characters instead of pretending every inscription is perfectly preserved."]
],
sources:["Runic corpora and editions","Scandinavian runestone inscriptions","Bergen rune-sticks"]
},
{
category:"runes",slug:"rune-names-and-modern-meanings",tag:"MEANINGS",title:"Rune Names vs. Modern Meanings",
summary:"Historical rune names are real; many popular divination systems are modern constructions.",
sections:[
["A rune’s name does not give it one fixed meaning","Rune names preserved in medieval rune poems connect characters with words and concepts, but that does not automatically prove a standardized ancient divination meaning for every rune."],
["Magic existed","Runes could appear in magical, protective, memorial, ownership, and everyday contexts. It would be equally wrong to claim that runes were never associated with magic."],
["The important distinction","Historical runic practice and modern rune divination are not the same thing. Modern systems can have personal or spiritual value, but they should not be presented as fully documented Viking-Age manuals."]
],
sources:["Old English Rune Poem","Norwegian Rune Poem","Icelandic Rune Poem"]
},
{
category:"sagas",slug:"sagas-of-icelanders",tag:"ICELAND",title:"The Sagas of Icelanders",
summary:"Stories about families, court cases, revenge, and people forced to leave home. The writing often describes upsetting events in just a few words.",
sections:[
["Stories of a remembered age","The Sagas of Icelanders were written down mainly in medieval Iceland but are set largely in the settlement period and generations that followed. They mix family memory, literary craft, history, legal culture, and storytelling."],
["Violence under rules","Feuds matter, but so do assemblies, compensation, inheritance, witnesses, and reputation. The sagas often show people trying to use law before or alongside violence."],
["History or fiction?","Treating the sagas as either exact transcripts or pure invention misses their value. They preserve stories and memories passed down over time while also reflecting the concerns and literary techniques of the centuries in which they were written."]
],
sources:["Njáls saga","Egils saga","Laxdæla saga"]
},
{
category:"sagas",slug:"erik-the-red-and-vinland",tag:"EXPLORERS",title:"Erik the Red and Vinland",
summary:"Two sagas, overlapping memories, and one of the most important archaeological confirmations in Norse studies.",
sections:[
["Two versions of exploration","The Saga of the Greenlanders and the Saga of Erik the Red tell related but different stories about western voyages. They disagree on important details, including who discovered what and in what sequence."],
["The archaeology changed the debate","L'Anse aux Meadows proved that Norse people reached North America. That confirmation does not make every saga detail literal, but it transformed the question from whether Norse voyages occurred to how extensive they were."],
["Reading the disagreement","Contradictions between the sagas are evidence in their own right. They show how stories passed down by speaking, family prestige, geography, and literary shaping can produce different versions of the same remembered past."]
],
sources:["Saga of the Greenlanders","Saga of Erik the Red","L'Anse aux Meadows"]
},
{
category:"sagas",slug:"volsungs-dragons-and-cursed-gold",tag:"HEROIC",title:"Völsungs, Dragons, and Cursed Gold",
summary:"Sigurd, Brynhild, Fáfnir, betrayal, and one of the North's great tragic story cycles.",
sections:[
["A heroic cycle, not a simple adventure","The Völsung material follows generations marked by violence, prophecy, broken oaths, supernatural ancestry, and revenge. Sigurd's killing of the dragon Fáfnir is only one episode in a much larger tragedy."],
["The cursed treasure","Gold taken from Andvari carries doom through the story. Possession does not bring security; it intensifies greed, betrayal, and death."],
["Many versions survive","The cycle appears in different forms across Eddic poetry, Völsunga saga, and related Germanic traditions. Names, motives, and events shift between versions, reminding us that heroic legend was never frozen into one official text."]
],
sources:["Völsunga saga","Poetic Edda","Reginsmál and Fáfnismál"]
},
{
category:"sagas",slug:"grettir-the-strong",tag:"OUTLAWS",title:"Grettir the Strong",
summary:"Grettir faces enemies, court cases, ghosts, and curses. His great strength does not keep him safe.",
sections:[
["Strength without safety","Grettir Ásmundarson is immensely strong, quick-tempered, and repeatedly drawn into conflict. His abilities do not save him from the legal and social consequences that eventually make him an outlaw."],
["A saga with monsters","Grettis saga contains ghosts, revenants, curses, and monstrous encounters alongside lawsuits, farms, travel, and feud. The supernatural is not separated into a different fantasy universe; it exists beside ordinary medieval life."],
["The cost of outlawry","Outlawry meant exclusion from legal protection and community. Grettir's long isolation turns heroic strength into vulnerability, making the saga as much about loneliness and social death as physical danger."]
],
sources:["Grettis saga","Medieval Icelandic outlaw law","Icelandic saga tradition"]
}
];

const moreArticles=[
["history","who-was-a-viking","IDENTITY","Who Was a Viking? Activity, Identity, and Ethnicity","A Viking was defined more by what someone did than by belonging to a single ethnic people.",
[["Not a nation or race","In Old Norse, víkingr referred to a person associated with raiding or expeditionary activity, while víking could refer to the activity itself. A Scandinavian farmer, craftworker, trader, or ruler was not automatically a Viking simply because of where they were born."],
["Mixed crews and mixed worlds","Raiding, trading, settlement, intermarriage, and military alliances created mixed communities, especially around Ireland, Britain, and the Irish Sea. Gaelic, Brittonic, Norse, and other people could fight, travel, and settle together."],
["Why the modern label causes confusion","Today 'Viking' is often used for nearly everyone in Viking-Age Scandinavia. That shorthand is convenient, but it can hide the difference between ethnicity, language, place, and activity."]],
["Judith Jesch, Ships and Men in the Late Viking Age","Clare Downham, Warfare and Peoplehood","Cambridge History of Scandinavia"]],
["history","norse-gaels-and-the-irish-sea","NORSE-GAELS","Norse-Gaels and the Irish Sea","Ireland, Scotland, the Hebrides, and the Isle of Man became cultural crossroads rather than clean ethnic borders.",
[["A blended world","Scandinavian settlers and local Gaelic populations interacted through warfare, trade, marriage, slavery, conversion, and politics. Over generations, identities and material culture became increasingly mixed."],
["Not simply Norse or Celtic","Labels such as Norse-Gael are useful because they acknowledge communities that cannot be described well as purely Scandinavian or purely Gaelic."]],
["Irish annals","Archaeology of Dublin and the Irish Sea","Studies of Hiberno-Norse culture"]],
["history","women-in-the-viking-age","WOMEN","Women in the Viking Age","Women managed homes, made cloth, traveled, and inherited property. Graves and written accounts help us learn about their lives.",
[["Work and authority","Women were central to household production, especially textiles, food, livestock, and estate management. Their legal and economic roles varied by region and status."],
["Evidence is uneven","Burials, law codes, sagas, and archaeology reveal important patterns, but none gives a complete picture of every woman's life."]],
["Viking-Age burials","Medieval Scandinavian law codes","Textile archaeology"]],
["history","slavery-and-thralls","THRALLS","Slavery and Thralls in the Norse World","Captivity and forced labor were not side notes to Viking-Age society; they were part of its economy and warfare.",
[["A harsh reality","People were captured in raids, traded, inherited, and forced to work in households and agriculture. The Old Norse term þræll is commonly translated as thrall or enslaved person."],
["Connected to expansion","Raiding networks and slave markets linked Scandinavia to Britain, Ireland, eastern Europe, and beyond."]],
["Irish annals","Scandinavian law codes","Archaeology of Viking-Age settlements"]],
["history","berserkers-history-and-myth","BERSERKERS","Berserkers: History and Myth","The famous berserker image is rooted in real words and texts, but modern portrayals go far beyond the evidence.",
[["What the sources say","Berserkir appear in poetry and later sagas as unusually fierce fighters. The exact social role and behavior behind the term remain debated."],
["What we should not assume","Claims about drugs, supernatural transformation, or uniform battle rituals are often repeated more confidently than the evidence allows."]],
["Skaldic poetry","Icelandic sagas","Old Norse lexical studies"]],
["history","viking-age-law-and-things","LAW","Law, Things, and Assemblies","Norse societies relied on public assemblies, legal procedure, witnesses, compensation, and negotiation as well as force.",
[["The thing","Assemblies known as things handled disputes, lawmaking, judgments, inheritance, and political business."],
["Law and power","Legal systems did not eliminate violence, but they provided recognized structures for managing conflict and status."]],
["Icelandic Grágás","Gulating law","Saga accounts of assemblies"]],
["history","danelaw-and-england","ENGLAND","The Danelaw and Norse England","Scandinavian armies became settlers and rulers across large parts of England.",
[["From raiding to settlement","By the ninth century, Scandinavian forces were not merely striking coasts and leaving. Some seized territory, wintered, farmed, and built political power."],
["A lasting footprint","Place names, archaeology, law, language, and settlement patterns preserve the impact of Scandinavian migration and rule."]],
["Anglo-Saxon Chronicle","Archaeology of York","Place-name studies"]],
["history","dublin-viking-city","DUBLIN","Dublin: From Longphort to Norse-Gael City","Dublin grew from a raiding base into one of the most important trading centers of the Viking world.",
[["A strategic harbor","Norse forces established longphort bases in Ireland in the ninth century, and Dublin became a major political and commercial center."],
["A mixed city","Over time Dublin's population and culture became increasingly intertwined with the surrounding Gaelic world."]],
["Irish annals","Dublin excavations","Hiberno-Norse artifact studies"]],
["history","varangians-and-the-east","EAST","Varangians, Rus, and the Eastern Routes","Scandinavians traveled river systems toward Byzantium and the Islamic world as traders, warriors, and settlers.",
[["Eastward movement","Travelers from Scandinavia moved through the Baltic and river networks of eastern Europe, participating in trade and political formation."],
["The Varangian Guard","Scandinavian and later other northern warriors served Byzantine emperors in the famous Varangian Guard."]],
["Primary chronicles of Rus","Byzantine sources","Arabic travel accounts"]],
["history","conversion-to-christianity","CONVERSION","The Conversion of Scandinavia","Christianization was gradual, political, uneven, and different from one region to another.",
[["No single conversion moment","Kings promoted Christianity, missionaries worked over generations, and older beliefs did not vanish overnight."],
["Archaeology of change","Burial practices, crosses, churches, runestones, and objects such as Thor's-hammer pendants reveal overlapping identities."]],
["Jelling monuments","Missionary chronicles","Conversion-period archaeology"]],
["history","viking-age-food-and-feasts","FOOD","Food, Feasts, and Survival","Grain, dairy, fish, meat, preserved foods, and seasonal scarcity shaped everyday life.",
[["Ordinary diet","Meals depended on local ecology and status. Barley, oats, dairy, fish, livestock, wild foods, and preserved products were common components."],
["Feasting and status","Large gatherings could display wealth, alliances, hospitality, and political power."]],
["Archaeobotany","Animal-bone assemblages","Settlement archaeology"]],
["history","clothing-and-textiles","CLOTHING","Clothing, Textiles, and Dress","Wool, linen, dyes, brooches, and skilled textile work made clothing one of the most labor-intensive parts of daily life.",
[["Textiles were essential technology","Spinning and weaving consumed enormous labor and produced clothing, sailcloth, blankets, and trade goods."],
["Dress communicated identity","Brooches, beads, fabric quality, and regional styles could signal status and cultural connections."]],
["Textile finds","Burial archaeology","Experimental archaeology"]],
["mythology","loki-trickster-and-outsider","LOKI","Loki — Trickster, Outsider, Catastrophe","Helper, mocker, shape-shifter, parent of monsters, and finally enemy of the gods.",
[["A changing role","Loki helps the gods in some stories and causes disasters in others. That makes “god of mischief” an incomplete description of him."],
["Toward Ragnarök","Later in the mythic cycle, Loki becomes tied to Baldr's death and the enemies who break loose at Ragnarök."]],
["Lokasenna","Prose Edda","Poetic Edda"]],
["mythology","freya-seidr-love-and-war","FREYJA","Freyja — Seiðr, Desire, Wealth, and the Dead","Freyja is linked with love, magic, wealth, and war. The stories also describe her grief for her missing husband.",
[["More than a love goddess","Freyja is associated with seiðr, precious objects, desire, fertility, and the dead."],
["Folkvangr","Some slain warriors are said to go to Freyja's field Fólkvangr, reminding us that Valhalla was not the only destination for the battle-dead."]],
["Grímnismál","Prose Edda","Skáldskaparmál"]],
["mythology","tyr-law-courage-and-fenrir","TYR","Týr — Law, Courage, and Fenrir","Týr puts his hand in Fenrir’s mouth as a guarantee that the gods will keep their promise. When they break it, he loses the hand.",
[["The binding of Fenrir","The gods persuade Fenrir to accept the magical fetter Gleipnir. Týr places his hand in the wolf's mouth as a pledge and loses it when the gods refuse to release him."],
["What we do not know about Týr","Týr appears less often in surviving sources than Odin or Thor, so broad claims about his original role require caution."]],
["Gylfaginning","Poetic references to Týr","Comparative Germanic studies"]],
["mythology","baldr-death-and-return","BALDR","Baldr — Death, Grief, and Return","The death of Baldr is one of the emotional turning points on the road to Ragnarök.",
[["The impossible death","Baldr's mother Frigg seeks promises from the world not to harm him, but mistletoe becomes the exception exploited in the story."],
["After Ragnarök","Baldr is also named among those who return after the world's destruction, linking tragedy with renewal."]],
["Baldrs draumar","Prose Edda","Völuspá"]],
["mythology","hel-and-the-realm-of-the-dead","HEL","Hel and the Realm of the Dead","Hel can mean both a being and a realm, and it should not be flattened into the Christian idea of Hell.",
[["A word, a place, and a ruler","Old Norse Hel can refer to the realm of the dead, while Snorri also personifies Hel as the daughter of Loki and Angrboða who is given authority over those sent to her. Readers should not assume every use of the word refers to exactly the same concept."],
["Not the Christian Hell","Hel is not simply a fiery prison where morally wicked souls are punished. Norse afterlife traditions preserve several destinations and overlapping ideas, and death by illness or age is especially associated with Hel in Snorri's account."],
["Baldr goes to Hel","After Baldr's death, Hermóðr rides to Hel and asks for his return. The episode presents Hel as a destination that can be traveled to and negotiated within, not merely an abstract state of damnation."],
["What does Hel look like?","Snorri supplies vivid names and details for Hel's hall and household, but these should not automatically be treated as a single Viking-Age creed. Poetic references are often briefer, and the surviving evidence does not give one standardized geography of the dead."],
["Hel and the road downward","Old Norse literature repeatedly imagines journeys toward the dead through roads, gates, rivers, bridges, mounds, or downward movement. These images overlap without forming one perfectly consistent map."],
["Why the confusion persists","The English words Hel and Hell are historically related, but similarity of name does not make pre-Christian Norse Hel equivalent to later Christian Hell. Conversion-era and medieval authors also wrote within Christian cultures, making careful source comparison essential."]],
["Gylfaginning","Baldrs draumar","Völuspá","Old Norse death vocabulary","Medieval Scandinavian afterlife studies"]],
["mythology","fenrir-the-great-wolf","FENRIR","Fenrir — The Great Wolf","Bound by the gods, feared for what he will become, and destined to kill Odin.",
[["The wolf the gods helped create","Fenrir is a child of Loki and the jötunn Angrboða. Snorri's account says the gods bring the young wolf among themselves after learning prophecies about Loki's children. Fenrir grows quickly, and only Týr is willing to feed him."],
["Fear creates the prison","The gods' fear is not baseless: prophecy links Fenrir to catastrophe. But their solution is deception. After Fenrir breaks two ordinary fetters, the gods obtain Gleipnir, a magically made ribbon that looks impossibly slight."],
["Týr's hand","Fenrir suspects a trick and agrees to test Gleipnir only if a god places a hand in his mouth as a pledge. Týr accepts. When Fenrir discovers he cannot escape and the gods refuse to free him, the wolf bites off Týr's hand. The episode makes courage, oath-like trust, fear, and betrayal inseparable."],
["Bound until the end","The prose tradition describes Fenrir restrained until Ragnarök. Völuspá's wolf imagery is more compressed and poetic, one reason it is worth distinguishing what the poems actually say from Snorri's later, more orderly narrative."],
["At Ragnarök","Fenrir breaks free during the final catastrophe and kills Odin. Odin's son Víðarr then avenges his father by killing the wolf. Different texts preserve details differently, but Fenrir's place in Odin's death is central."],
["What Fenrir is not","Fenrir is not simply a Norse version of a modern demonic hellhound. He belongs to a mythic family tied to Ragnarök, and his story is disturbing partly because the gods know a future danger and choose actions that help turn him into an enemy."]],
["Gylfaginning","Völuspá","Vafþrúðnismál","Lokasenna"]],
["mythology","jormungandr-world-serpent","JÖRMUNGANDR","Jörmungandr — The World Serpent","The serpent encircling Midgard is both Thor's recurring enemy and part of the structure of the world.",
[["Loki's serpent child","Jörmungandr is counted among the children of Loki and Angrboða. In Snorri's account, Odin has the serpent thrown into the sea surrounding the inhabited world, where it grows until it can encircle the earth and grasp its own tail."],
["Thor lifts what he cannot see","During Thor's visit to Útgarða-Loki, he is challenged to lift a cat. He manages only to raise one paw. The cat is really Jörmungandr in disguise. Thor has lifted part of the enormous serpent without knowing it."],
["The fishing expedition","Hymiskviða preserves the famous encounter in which Thor goes fishing with the giant Hymir, uses an ox head as bait, and hooks the serpent. Thor and Jörmungandr confront one another across the edge of the boat in one of the mythology's most vivid scenes."],
["The story changes with the teller","Later prose says Hymir cuts the line and the serpent sinks away. Other poetic and visual evidence has fueled debate over whether versions of the story may once have ended differently. Norse myths were transmitted in variants, not as one fixed canonical script."],
["Mutual destruction","At Ragnarök, Thor kills Jörmungandr but walks only nine steps before falling dead from the serpent's venom. Neither enemy truly escapes the encounter."],
["A boundary made alive","Modern art often treats Jörmungandr as simply a gigantic sea monster. In the sources it is stranger: an enemy of Thor whose body also marks the scale and boundary of the human world."]],
["Hymiskviða","Völuspá","Gylfaginning","Húsdrápa","Viking-Age and medieval Thor-fishing imagery"]],
["mythology","valkyries-choosers-of-the-slain","VALKYRIES","Valkyries — Choosers of the Slain","Warrior figures, supernatural women, fate, poetry, and later romantic reinvention.",
[["What the name means","The Old Norse valkyrja is commonly understood as 'chooser of the slain.' That is a useful starting point: valkyries belong first to the supernatural machinery of battle, death, fate, and Odin rather than to a historical military unit."],
["More complex than shield-maidens","Valkyries are not simply human shield-maidens with supernatural accessories. Some texts place them among Odin's agents who determine or gather the battle-dead; others show them serving drink in Valhalla or entering heroic stories as formidable women with supernatural identities."],
["Beautiful and terrifying","Later art often softens valkyries into noble armored maidens. Old Norse poetry can be much darker. Darraðarljóð in Njáls saga imagines women weaving the outcome of battle on a gruesome loom made from weapons and human remains, binding valkyries to slaughter as well as glory."],
["Valkyries and heroic legend","Poems about figures such as Sigrdrífa and the Helgi traditions blur categories that modern readers like to keep separate: supernatural chooser, warrior woman, lover, teacher, and doomed heroic figure can overlap."],
["Did Viking women become valkyries?","The literary category should not be used as automatic archaeological proof for human female warriors. Questions about women in warfare require their own evidence from graves, osteology, objects, texts, and context."],
["The later image","Opera, Romantic art, fantasy, games, and film have created a powerful modern valkyrie image. Those reinventions are part of the figure's cultural history, but they should not be projected backward unchanged onto Viking-Age belief."]],
["Poetic Edda","Skaldic poetry","Helgakviða Hundingsbana","Sigrdrífumál","Darraðarljóð in Njáls saga"]],
["mythology","norns-and-fate","NORNS","Norns and Fate","Past, present, future, destiny, birth, and the unsettling limits placed on gods and humans.",
[["More than three women of fate","Modern summaries often reduce the Norns to exactly three figures representing past, present, and future. Völuspá names Urðr, Verðandi, and Skuld, but other Old Norse material speaks of many norns connected with individual lives and births."],
["At the roots of Yggdrasil","Völuspá places the three named norns by the tree, where they establish laws and shape or assign lives. Snorri develops this into a more systematic account at Urðarbrunnr, the Well of Urðr."],
["Fate is not one simple doctrine","Old Norse texts use several words and images for destiny, luck, necessity, lifespan, and the consequences of action. 'The Vikings believed everything was predetermined' is too neat for the surviving evidence."],
["Norns at birth","Some texts describe norns arriving around a person's birth and shaping the course or length of life. Snorri also distinguishes good and bad norns in explaining unequal fortunes, although his organization of older material should be read critically."],
["Skuld and the valkyries","Skuld is not confined to a modern 'future' role. Völuspá also names Skuld among valkyries, a reminder that mythological categories overlap and that tidy charts can hide how the poems actually work."],
["What their names suggest","Urðr is connected with what has happened or become, Verðandi with becoming or happening, and Skuld with what is owed or shall be. Translating those directly as Past, Present, and Future is memorable but more rigid than the Old Norse words themselves."]],
["Völuspá","Gylfaginning","Fáfnismál","Old Norse fate vocabulary","Old Norse-Icelandic studies of norns and destiny"]],
["mythology","seidr-volur-and-magic","SEIÐR","Seiðr, Völur, and Norse Magic","Prophecy, trance, social unease, ritual specialists, and a body of evidence that is real but incomplete.",
[["A practiced form of magic","Seiðr is associated with prophecy and manipulation in literary sources and is especially connected with female ritual specialists known as völur."],
["Gender and stigma","Some sources connect male practice of seiðr with accusations of ergi, making the topic important for understanding both magic and gender norms."]],
["Eiríks saga rauða","Ynglinga saga","Archaeological interpretations of ritual staffs"]],
["mythology","creation-ginnungagap-and-ymir","CREATION","Creation: Ginnungagap, Ymir, and the First World","In the creation story, heat and cold meet in a great gap. Later, the gods make the world from the body of a being called Ymir.",
[["Fire, ice, and emergence","Later accounts describe heat from Muspelheim and cold from Niflheim meeting in Ginnungagap, where Ymir emerges."],
["A world made from a body","Odin and his brothers kill Ymir and use his body to form the ordered world, a violent act of creation rather than creation from nothing."]],
["Vafþrúðnismál","Grímnismál","Gylfaginning"]],
["mythology","dwarfs-in-norse-myth","DWARFS","Dwarfs in Norse Myth","Master smiths, dangerous bargains, strange origins, and some of the gods' greatest treasures.",
[["Makers of impossible objects","Dwarfs are responsible for some of the gods' defining possessions. Skáldskaparmál credits dwarf smiths with Mjölnir, Gungnir, Draupnir, the ship Skíðblaðnir, Freyr's golden boar, and Sif's replacement hair."],
["A strange beginning","Snorri connects dwarfs with life arising in Ymir's dead flesh before the gods give them understanding and human-like form. Völuspá preserves long lists of dwarf names but does not offer a simple matching origin story, another example of the texts giving different accounts."],
["Alvíss and Thor","In Alvíssmál, the dwarf Alvíss comes to claim Thor's daughter. Thor keeps him talking through the night by asking questions about the universe. When sunlight arrives, Alvíss is caught by dawn. The poem links dwarfs with extraordinary knowledge as well as danger."],
["Craft, desire, and violence","Dwarf stories are not harmless workshop tales. Supernatural objects are acquired through wagers, coercion, killing, trickery, and sexual or material bargaining. Their craftsmanship often places them inside morally uncomfortable stories."],
["Not Tolkien's dwarves","The medieval material does not give one consistent dwarf civilization with a standardized appearance, culture, height, weapon set, or mountain kingdom. Modern fantasy owes an enormous debt to Norse names and motifs, but it has also made the category far more uniform."],
["Dwarfs, stones, and underground places","Some sources associate dwarfs with stones, mountains, and underground spaces, while others move them through the mythic world more freely. Claims that every Norse dwarf lived underground or turned to stone in sunlight go beyond what all the evidence can support."]],
["Völuspá","Skáldskaparmál","Alvíssmál","Gylfaginning","Old Norse dwarf traditions"]],
["runes","runestones-memory-status-and-power","RUNESTONES","Why Runestones Were Raised","Runestones remembered people who had died. They could also name relatives, claim property, describe journeys, or state religious beliefs.",
[["Monuments in words and stone","Many runestones commemorate the dead, but their texts can also record bridge building, travel, ownership, or religious identity."],
["Where a runestone stood mattered","A runestone was not just writing. Its placement, visibility, ornament, patron, and wording all contributed to its message."]],
["Swedish runestone corpora","Jelling stones","Uppland inscriptions"]],
["runes","jelling-stones","JELLING","The Jelling Stones","These stones name Danish rulers, describe their achievements, and show the arrival of Christianity.",
[["A royal statement","The large Jelling stone commissioned by Harald Bluetooth announces achievements involving Denmark, Norway, and Christianity."],
["A changing religious world","Its imagery and inscription make Jelling central to discussions of conversion and royal power."]],
["Jelling monuments","Danish National Museum research","Runic editions"]],
["runes","bergen-rune-sticks","BERGEN","The Bergen Rune-Sticks","Everyday writing survives in wood: messages, ownership marks, prayers, business, jokes, and personal notes.",
[["Runes in daily life","The Bryggen excavations in Bergen produced hundreds of inscribed wooden objects, showing that people used runes on small everyday objects as well as large stones."],
["An ordinary technology","These finds reveal runes being used for practical communication as well as religious and magical purposes."]],
["Bryggen excavations","Norwegian runic corpus","Bergen archaeological reports"]],
["runes","runes-and-magic","MAGIC","Runes and Magic: What the Evidence Actually Shows","Runes could be magical, but not every rune was magical and not every inscription was a spell.",
[["Real magical contexts","Some inscriptions ask for protection or healing, threaten a curse, or call on supernatural beings."],
["Avoiding the opposite mistake","It is inaccurate both to claim that all runes were mystical symbols and to claim that runes had nothing to do with magic."]],
["Runic amulets","Sigrdrífumál","Scandinavian magical inscriptions"]],
["runes","bind-runes-history-and-modern-use","BIND RUNES","Bind Runes: Historical Forms and Modern Reinvention","Combined rune forms existed historically, but modern symbolic bind-rune systems often work very differently.",
[["What a bind rune is","Two or more rune shapes can share strokes in a single graphic form. Historical examples appear in inscriptions and manuscripts."],
["Modern practice","Many modern bind runes are intentionally designed symbolic emblems. Call them modern designs unless an older example has been found."]],
["Runic inscriptions","Medieval manuscripts","Modern runology studies"]],
["runes","rune-poems","RUNE POEMS","The Rune Poems","Medieval poems preserve rune names and associations, but they come from different times and languages.",
[["Three major traditions","The Old English, Norwegian, and Icelandic rune poems are key sources for rune names and imagery."],
["Not one ancient handbook","They should not be merged uncritically into a single Viking-Age divination guide."]],
["Old English Rune Poem","Norwegian Rune Poem","Icelandic Rune Poem"]],
["sagas","njals-saga","NJÁLS SAGA","Njáls Saga — Law, Feud, and Catastrophe","One of Iceland's greatest sagas turns legal conflict and personal loyalty into a long tragedy.",
[["Law before blood","The saga repeatedly moves between courts, compensation, alliances, and violence, showing how closely law and feud were connected."],
["The burning","Its most famous catastrophe, the burning of Njáll and his household, transforms private conflict into a moral and political disaster."]],
["Brennu-Njáls saga","Icelandic legal history","Saga scholarship"]],
["sagas","egils-saga","EGILS SAGA","Egils Saga — Poet, Killer, Survivor","Egill Skallagrímsson is violent, brilliant, ugly, politically dangerous, and one of saga literature's unforgettable figures.",
[["A warrior poet","Egill combines raiding and fighting with skaldic poetry of extraordinary importance."],
["Memory and literature","The saga's relationship to historical Egill is complex, but its poems and social world remain major sources for Norse culture."]],
["Egils saga","Skaldic poetry","Icelandic saga studies"]],
["sagas","laxdaela-saga","LAXDÆLA","Laxdæla Saga — Love, Pride, and Blood","A family saga where desire, status, jealousy, and revenge drive generations toward tragedy.",
[["A social world","The saga is rich in travel, marriage, prestige, clothing, kinship, and conversion."],
["Guðrún Ósvífrsdóttir","Guðrún's relationships and choices make her one of medieval Icelandic literature's most discussed characters."]],
["Laxdæla saga","Saga scholarship","Medieval Icelandic studies"]],
["sagas","saga-of-the-people-of-eyri","EYRBYGGJA","Eyrbyggja Saga — Feud, Hauntings, and a Restless Landscape","Law disputes, family rivalry, ghosts, pagan ritual, and conversion occupy the same landscape.",
[["History and the uncanny","Eyrbyggja saga is especially useful for seeing how supernatural episodes can coexist with detailed social and legal storytelling."],
["A remembered district","The story is deeply tied to place, genealogy, and local memory in western Iceland."]],
["Eyrbyggja saga","Icelandic archaeology","Saga landscape studies"]],
["sagas","kings-sagas","KINGS","The Kings' Sagas","Royal biography, warfare, conversion, propaganda, and political memory across Norway's past.",
[["History shaped as story","Works such as Heimskringla preserve valuable traditions but were written with literary and political purposes."],
["Reading critically","Royal speeches and dramatic scenes cannot simply be treated as transcripts of Viking-Age events."]],
["Heimskringla","Morkinskinna","Fagrskinna"]],
["sagas","poetic-edda-guide","POETIC EDDA","The Poetic Edda: A Guide","A manuscript collection containing some of the most important surviving poems about Norse gods and heroes.",
[["Not a single authored book","The poems differ in age, style, subject, and likely origins. Their collection in one manuscript does not mean they were originally conceived as one work."],
["Why it matters","These poems preserve stories about Odin, Thor, Ragnarök, and other gods and heroes that we might otherwise have lost."]],
["Codex Regius GKS 2365 4to","Eddic scholarship","Old Norse textual studies"]],
["sagas","prose-edda-guide","PROSE EDDA","The Prose Edda: A Guide","Snorri Sturluson's handbook preserves invaluable mythology while also interpreting it through a medieval Christian lens.",
[["A manual for poets","The work explains poetic language, kennings, mythology, and meter for an audience learning skaldic tradition."],
["Essential but not neutral","Snorri is one of our richest sources, but he wrote centuries after many myths originated and organized them for his own purposes."]],
["Prose Edda","Snorri Sturluson studies","Old Norse poetics"]],
["sagas","how-to-read-a-saga","READING","How to Read a Norse Saga","Genealogies, understatement, law, sudden violence, humor, and silence all matter.",
[["Do not rush the names","Family relationships that seem tedious at first often become essential when inheritance, revenge, or marriage drives the plot."],
["Watch what is not said","Saga prose frequently understates emotion. A short sentence can carry more weight than pages of modern psychological explanation."]],
["Íslendingasögur","Saga literary studies","Medieval Icelandic culture"]]
].map(([category,slug,tag,title,summary,sections,sources])=>({category,slug,tag,title,summary,sections,sources}));

const expansionArticles=[
["mythology","frigg-queen-and-foreknowledge","FRIGG","Frigg — Queen, Mother, and Foreknowledge","A powerful goddess linked with marriage, motherhood, and knowledge that does not always prevent loss.",
[["What the stories tell us about Frigg","Frigg is Odin's wife in major literary sources and is closely associated with Baldr. She appears to possess knowledge of fate, though the surviving stories do not explain all her powers or duties."],["Baldr and grief","Her attempt to protect Baldr from every harmful thing is one of the best-known episodes in Norse myth and makes her an important part of the story of Baldr’s death."]],
["Poetic Edda","Prose Edda","Old Norse mythological studies"]],
["mythology","freyr-prosperity-peace-and-sacrifice","FREYR","Freyr — Prosperity, Peace, and Sacrifice","Fertility, kingship, wealth, good seasons, and a fatal bargain at Ragnarök.",
[["A god of prosperity","Freyr is associated with fertility, harvest, peace, wealth, and kingship. His worship appears to have been important in parts of Scandinavia."],["The lost sword","In the myth of Gerðr, Freyr gives up his sword, a choice that becomes crucial at Ragnarök when he faces Surtr without it."]],
["Skírnismál","Prose Edda","Ynglinga saga"]],
["mythology","njord-sea-wealth-and-ships","NJÖRÐR","Njörðr — Sea, Ships, and Wealth","A Vanir god of seafaring, prosperity, and coastal life.",
[["A god of the sea","Njörðr is linked to the sea, wealth, fishing, and favorable winds, making him especially relevant in a society shaped by maritime travel."],["A difficult marriage","His marriage to Skaði fails because neither can tolerate the other's preferred home, one by the sea and one in the mountains."]],
["Grímnismál","Gylfaginning","Old Norse religious studies"]],
["mythology","skadi-mountains-hunting-and-revenge","SKAÐI","Skaði — Mountains, Hunting, and Revenge","A jötunn who enters the gods' world seeking compensation for her father's death.",
[["From enemy to in-law","Skaði comes armed to Asgard demanding justice after the death of her father Þjazi. The gods negotiate compensation rather than fight."],["The mountain goddess","She becomes associated with skiing, hunting, winter landscapes, and rugged independence."]],
["Skáldskaparmál","Gylfaginning","Old Norse mythological studies"]],
["mythology","heimdall-guardian-of-bifrost","HEIMDALL","Heimdall — Guardian of Bifröst","A watchful god with unusually sharp sight and hearing and a final duel with Loki.",
[["The watcher","Heimdall guards the gods and is said to hear and see with extraordinary sharpness. He stands at the boundary between worlds."],["At Ragnarök","He blows Gjallarhorn to signal the crisis and is destined to kill and be killed by Loki."]],
["Grímnismál","Völuspá","Prose Edda"]],
["mythology","idunn-and-the-apples","IÐUNN","Iðunn and the Apples of Youth","Iðunn keeps the apples that help the gods stay young.",
[["Youth preserved","Iðunn keeps apples associated with the gods' youth and renewal."],["The abduction","When she is taken by Þjazi, the gods begin to age, forcing Loki to recover her."]],
["Skáldskaparmál","Old Norse mythological studies"]],
["mythology","bragi-poetry-and-memory","BRAGI","Bragi — Poetry and Memory","Bragi is linked with poetry and skilled speech, both of which were valued by Norse rulers and their followers.",
[["A god linked with poetry","Bragi is linked with poetry and verbal skill, though the relationship between the god and the historical poet Bragi Boddason has long been debated."],["A literary god","His presence reflects the enormous cultural value placed on poetry in elite Norse society."]],
["Lokasenna","Skáldskaparmál","Skaldic poetry studies"]],
["mythology","vidar-silent-avenger","VÍÐARR","Víðarr — The Silent Avenger","A quiet god whose defining act is vengeance for Odin.",
[["The silent one","Víðarr appears only briefly in surviving sources but is marked by strength and restraint."],["Odin avenged","At Ragnarök he kills Fenrir after the wolf devours Odin, making him one of the gods who survives the catastrophe."]],
["Völuspá","Vafþrúðnismál","Gylfaginning"]],
["mythology","vali-avenger-of-baldr","VÁLI","Váli — Born for Vengeance","A god whose role centers on avenging Baldr's death.",
[["A single purpose","Váli matures with supernatural speed and exists in the myths chiefly to punish Höðr for Baldr's killing."],["Survival","He is also named among the gods who remain after Ragnarök."]],
["Baldrs draumar","Vafþrúðnismál","Prose Edda"]],
["mythology","ullr-archery-and-skis","ULLR","Ullr — Archery, Skis, and Oaths","An important but poorly understood god preserved in place names and brief literary references.",
[["More important than the stories suggest","Ullr has surprisingly little surviving myth despite numerous Scandinavian place names that imply older religious importance."],["What survives","Texts associate him with bows, skis, combat, and oaths, but much of his cult is lost to us."]],
["Grímnismál","Place-name evidence","Old Norse religious studies"]],
["mythology","aegir-ran-and-the-sea","SEA","Ægir and Rán — The Dangerous Sea","Hospitality, drowning, nets, and the sea imagined as a powerful household.",
[["The sea as a social world","Ægir hosts the gods in famous mythic scenes, while Rán is associated with the sea and with taking the drowned."],["A maritime imagination","Their stories reflect both dependence on and fear of the sea."]],
["Lokasenna","Skáldskaparmál","Old Norse sea imagery"]],
["mythology","bifrost-the-burning-bridge","BIFRÖST","Bifröst — The Burning Bridge","The famous bridge links realms and is destined to break.",
[["A cosmic crossing","Bifröst connects the gods' world with other parts of the cosmos and is guarded by Heimdall."],["Its destruction","At Ragnarök the bridge fails beneath the forces crossing it, showing that even cosmic structures are temporary."]],
["Grímnismál","Gylfaginning"]],
["mythology","valhalla-what-it-really-was","VALHALLA","Valhalla — What the Sources Actually Say","A hall of selected battle-dead, not a universal Norse heaven.",
[["Odin's hall","Valhalla is where some slain warriors prepare for Ragnarök under Odin."],["Not the only afterlife","Other dead go elsewhere, and the sources describe several destinations rather than one universal set of rules about life after death."]],
["Grímnismál","Vafþrúðnismál","Gylfaginning"]],
["mythology","folkvangr-freyjas-field","FÓLKVANGR","Fólkvangr — Freyja's Field","A lesser-known destination for some of the slain.",
[["Beyond Valhalla","Grímnismál says Freyja receives a share of the battle-dead in Fólkvangr."],["Why it matters","The passage complicates modern assumptions that all worthy warriors automatically went to Valhalla."]],
["Grímnismál","Old Norse afterlife studies"]],
["mythology","draugr-the-restless-dead","DRAUGR","Draugar — The Restless Dead","The Norse dead did not always stay quietly in their graves.",
[["Not a modern zombie","In the sagas, revenants usually have solid bodies. They can guard mounds, attack the living, crush opponents, spread terror, and remain attached to possessions or places. Treating every draugr as a generic zombie erases much of what makes the stories strange."],
["Glámr and Grettir","One of the most memorable revenants appears in Grettis saga. Glámr returns after death, haunts the countryside, kills animals and people, and eventually wrestles Grettir in a confrontation that leaves the hero with a lasting curse and fear of darkness."],
["A farm full of dead people","Eyrbyggja saga preserves a different cluster of hauntings in which the dead repeatedly appear around a household. The response includes both physical measures and a striking legal procedure: the troublesome dead are formally summoned and driven out through a kind of door-court."],
["How do you stop one?","Saga solutions vary. People may dig up a body, remove its head, burn it, or move it to stop it from returning. There is no single medieval 'draugr rulebook,' and details belong to particular narratives."],
["Burial, property, and memory","Revenant stories repeatedly connect death with land, inheritance, social disorder, dangerous outsiders, and the failure of a corpse to leave the community behind. They can be read as horror stories while still revealing medieval concerns."],
["Evidence and caution","The sagas were written down in Christian medieval Iceland, often centuries after the periods they describe. They are excellent evidence for medieval storytelling and ideas about the restless dead, but they cannot simply be treated as exact records of what everyone in the Viking Age believed."]],
["Grettis saga","Eyrbyggja saga","Old Norse-Icelandic revenant traditions","Medieval Icelandic folklore studies"]],
["history","lindisfarne-and-the-viking-age","LINDISFARNE","Lindisfarne and the Viking Age","The 793 raid became symbolic, but it was not the beginning of all Scandinavian overseas activity.",
[["Why 793 matters","The attack on Lindisfarne shocked Christian writers and later became a conventional starting date for the Viking Age."],["A symbolic date","Scandinavian movement and trade existed before 793, so the date is useful but should not be mistaken for a sudden beginning."]],
["Anglo-Saxon Chronicle","Alcuin's letters","Northumbrian history"]],
["history","the-great-heathen-army","GREAT ARMY","The Great Heathen Army","A major Scandinavian force transformed warfare and settlement in ninth-century England.",
[["More than a raid","The army campaigned for years, captured kingdoms, wintered in England, and helped create lasting Scandinavian settlement."],["Archaeology and texts","Written sources and sites such as Repton provide complementary but imperfect evidence."]],
["Anglo-Saxon Chronicle","Repton archaeology","Viking-Age England studies"]],
["history","alfred-and-the-vikings","WESSEX","Alfred and the Scandinavian Wars","Warfare, negotiation, fortification, and political survival reshaped late ninth-century England.",
[["War and recovery","Alfred of Wessex fought Scandinavian armies and eventually secured a political settlement."],["Beyond battlefield myths","Fortified burhs, diplomacy, law, and administration mattered alongside famous battles."]],
["Anglo-Saxon Chronicle","Asser's Life of Alfred","Early medieval English studies"]],
["history","york-jorvik","JÓRVÍK","Jórvík — Scandinavian York","A conquered city became a major center of trade, craft, and mixed urban culture.",
[["A Scandinavian city","York came under Scandinavian control and developed strong connections across the North Sea world."],["Archaeology beneath the streets","Excavations have revealed dense evidence for crafts, houses, trade, food, and daily life."]],
["Coppergate archaeology","Anglo-Saxon Chronicle","York Archaeological Trust studies"]],
["history","hedeby-trading-city","HEDEBY","Hedeby — Gateway of the Viking World","A major trading center linked Scandinavia to continental Europe and the Baltic.",
[["A strategic location","Hedeby sat near key overland and maritime routes in southern Jutland."],["Cosmopolitan trade","Archaeology reveals imported goods, crafts, defenses, and long-distance exchange."]],
["Hedeby archaeology","UNESCO documentation","Viking-Age trade studies"]],
["history","birka-trade-and-burials","BIRKA","Birka — Trade, Graves, and a Changing Viking World","A Swedish trading center famous for wealth, graves, and debates about identity.",
[["An international hub","Birka connected Mälaren with Baltic and eastern trade networks."],["Burial evidence","Its graves reveal weapons, jewelry, textiles, imported goods, and complex social identities."]],
["Birka archaeology","Bj 581 studies","Swedish History Museum research"]],
["history","oseberg-ship-burial","OSEBERG","The Oseberg Ship Burial","A spectacular burial with a ship, carved objects, textiles, animals, and two women.",
[["A remarkable grave","The Oseberg burial demonstrates elite wealth and ritual complexity in early ninth-century Norway."],["Why it matters","Its preservation offers rare insight into art, transport, textiles, and high-status female burial."]],
["Oseberg excavation reports","Museum of the Viking Age research"]],
["history","gokstad-ship-burial","GOKSTAD","The Gokstad Ship Burial","A powerful ship burial illustrating seafaring, status, and elite commemoration.",
[["The ship","The Gokstad vessel was fast, seaworthy, and suited to open-water travel."],["The burial","The mound contained a high-status man, animals, equipment, and a vessel that transformed modern knowledge of Viking ships."]],
["Gokstad excavation reports","Museum of the Viking Age research"]],
["history","ring-fortresses-of-denmark","FORTRESSES","The Danish Ring Fortresses","Trelleborg-style fortresses reveal organized royal power on a scale that challenges the image of fragmented Viking society.",
[["Geometric strongholds","Sites such as Trelleborg and Fyrkat use highly planned circular layouts."],["Kings and armies","Their construction is often linked to late tenth-century royal consolidation."]],
["Trelleborg archaeology","Fyrkat archaeology","Danish Viking-Age studies"]],
["history","harald-bluetooth","HARALD","Harald Bluetooth and the Making of Denmark","A king tied to state formation, fortresses, Christianity, and the Jelling monuments.",
[["A royal program","Harald's reign is associated with political consolidation and large-scale building projects."],["Christian kingship","The Jelling inscription famously links him with the Christianization of the Danes."]],
["Jelling stones","Danish royal archaeology","Medieval chronicles"]],
["history","cnut-the-great","CNUT","Cnut the Great and the North Sea Empire","A Scandinavian king ruled England, Denmark, and Norway within a vast political network.",
[["A maritime kingdom","Cnut's rule depended on fleets, aristocratic alliances, taxation, and administration across the North Sea."],["Not simply a conqueror","His English kingship used existing institutions as well as Scandinavian power."]],
["Anglo-Saxon Chronicle","Cnut's laws","Eleventh-century political studies"]],
["history","iceland-settlement-and-althing","ICELAND","Iceland — Settlement and the Alþingi","Migration, land-taking, law, and memory created a distinctive North Atlantic society.",
[["Settlement","Most permanent settlement began in the late ninth and tenth centuries."],["The Alþingi","The national assembly became a major legal and political institution without a king residing in Iceland."]],
["Landnámabók","Íslendingabók","Icelandic archaeology"]],
["history","greenland-norse-settlements","GREENLAND","The Norse Settlements of Greenland","For centuries, Norse communities farmed at the edge of the Arctic world.",
[["Eastern and Western Settlements","Greenland's Norse population built farms, churches, and trading networks."],["Disappearance","Climate, trade changes, isolation, ecology, and demography have all been investigated; no single simple cause explains the end."]],
["Greenland archaeology","Norse church excavations","Paleoenvironmental studies"]],
["history","viking-age-weapons","WEAPONS","Weapons of the Viking Age","Swords, spears, axes, bows, and shields varied greatly in cost, use, and status.",
[["No single Viking weapon","Spears were widespread, swords were expensive, axes ranged from tools to specialized weapons, and bows mattered too."],["Burial and reality","Weapon graves reveal status and symbolism as well as practical armament."]],
["Weapon burials","Metallurgical studies","Viking-Age archaeology"]],
["history","shields-and-shield-walls","SHIELDS","Shields and the Shield-Wall","Round shields are well attested; rigid modern ideas about shield-wall tactics are harder to prove.",
[["The shield","Archaeological finds show wooden round shields with central bosses."],["Tactical caution","Texts suggest close-order fighting, but detailed reconstructions of standardized formations often go beyond the evidence."]],
["Gokstad shields","Trelleborg finds","Early medieval warfare studies"]],
["history","viking-age-horses","HORSES","Horses in the Norse World","Transport, status, sacrifice, racing, and ritual made horses far more than farm animals.",
[["Practical importance","Horses moved people, goods, and messages and appear in both daily life and warfare."],["Ritual value","Horse remains in burials and sacrificial contexts suggest deep symbolic importance."]],
["Horse burials","Saga evidence","Scandinavian zooarchaeology"]],
["history","viking-age-childhood","CHILDHOOD","Childhood in the Viking Age","Children worked, learned, inherited, traveled, and died young in societies very different from modern childhood.",
[["Growing into work","Children likely learned household, craft, farming, and social skills early."],["Hard evidence is limited","Burials, skeletal studies, settlement finds, and later texts offer glimpses rather than a full picture."]],
["Bioarchaeology","Child burials","Settlement archaeology"]],
["history","viking-age-medicine","HEALTH","Health, Injury, and Medicine","Bones, tools, texts, and graves show trauma, disease, surgery, and practical care.",
[["Bodies as evidence","Skeletal remains reveal fractures, arthritis, infection, dental problems, and violent injury."],["Treatment","Some evidence suggests wound care, splinting, and surgical intervention, though later literary descriptions must be used cautiously."]],
["Bioarchaeology","Skeletal trauma studies","Medieval Scandinavian medical texts"]],
["history","viking-age-art-styles","ART","Viking-Age Art Styles","Animal forms, gripping beasts, ribbons, serpents, and interlace changed over centuries.",
[["Recognizable styles","Scholars identify styles such as Oseberg, Borre, Jelling, Mammen, Ringerike, and Urnes."],["Dating and identity","Art style helps archaeologists date objects and trace cultural connections."]],
["Scandinavian art-historical studies","Museum collections","Decorated metalwork"]],
["history","silver-hoards-and-hacksilver","SILVER","Silver, Hoards, and Hacksilver","Weighed silver linked commerce, raiding, tribute, and long-distance exchange.",
[["Silver as value","Coins, jewelry, ingots, and cut fragments could all function by weight."],["Why hoards matter","Deposits preserve evidence for trade routes, crisis, savings, and political change."]],
["Cuerdale Hoard","Scandinavian silver hoards","Numismatic studies"]],
["runes","anglo-saxon-futhorc","FUTHORC","The Anglo-Saxon Futhorc","Runic writing in England developed beyond the 24-rune Elder Futhark.",
[["An expanded alphabet","The Anglo-Saxon futhorc added signs as the language changed."],["A related tradition","It belongs to the wider history of runic writing but should not be confused with Viking-Age Younger Futhark."]],
["Old English Rune Poem","Anglo-Saxon runic inscriptions"]],
["runes","runes-on-weapons","WEAPON RUNES","Runes on Weapons","Names, ownership marks, makers' marks, and possible magical texts appear on weapons.",
[["Writing on valuable weapons","Weapons could carry inscriptions on blades, fittings, and scabbard parts."],["Not all are spells","Some marks are plainly names or ownership, while others are difficult to interpret."]],
["Vimose finds","Runic weapon inscriptions","Runological studies"]],
["runes","runes-on-amulets","AMULETS","Runes on Amulets","Small objects preserve prayers, protection, healing formulas, names, and difficult texts.",
[["Portable writing","Metal and bone amulets show runes used in intimate, personal contexts."],["Magic and religion","Some inscriptions combine Christian and older formulaic elements, illustrating cultural overlap."]],
["Runic amulets","Medieval Scandinavian inscriptions"]],
["runes","runic-graffiti","GRAFFITI","Runic Graffiti","Travelers carved names, boasts, prayers, and messages far from Scandinavia.",
[["Runes abroad","Runic graffiti appears in places reached by Scandinavian travelers, including the North Atlantic and eastern Mediterranean."],["Human voices","These brief marks often feel more personal than monumental inscriptions."]],
["Hagia Sophia runic graffiti","Maeshowe inscriptions","Runological corpora"]],
["runes","maeshowe-runes","MAESHOWE","The Maeshowe Runes","Medieval visitors left one of the richest collections of runic graffiti in Britain.",
[["A prehistoric tomb reused","Norse visitors entered the much older chambered tomb in Orkney."],["Messages on stone","The inscriptions include names, boasts, comments, and references to treasure."]],
["Maeshowe inscription corpus","Orkney archaeology"]],
["runes","runes-and-christianity","CHRISTIAN RUNES","Runes and Christianity","Christianity did not end runic writing; Christians used runes too.",
[["No clean break","Runestones and manuscripts can contain crosses, prayers, and Christian formulas in runic script."],["Writing system, not religion","Runes were an alphabet and could serve changing religious communities."]],
["Christian runestones","Medieval rune-sticks","Scandinavian conversion studies"]],
["runes","runemasters","RUNEMASTERS","Runemasters and Named Carvers","Some Viking-Age inscriptions identify the people who carved them.",
[["Specialists and signatures","Named carvers such as Öpir and Fot appear across groups of stones."],["Style and attribution","Linguistic habits and ornament help scholars identify workshops and regional traditions."]],
["Uppland runestones","Swedish runic corpora"]],
["runes","reading-damaged-runes","METHOD","How Scholars Read Damaged Runes","Weathering, missing stone, unusual spelling, and uncertain strokes make interpretation a disciplined puzzle.",
[["Documentation first","Researchers record shape, position, carving technique, and damage before translating."],["Degrees of certainty","Good editions distinguish clear readings from restorations and guesses."]],
["Runological editions","Photogrammetry studies","Epigraphic methods"]],
["sagas","gisla-saga","GÍSLA SAGA","Gísla Saga — Loyalty, Outlawry, and Doom","A tightly constructed tragedy about divided loyalties and a man who cannot escape his fate.",
[["The outlaw","Gísli becomes entangled in vengeance and spends years outside legal protection."],["Dreams and a threatened future","Dreams, loyalty, and social obligation make the saga unusually tense and personal."]],
["Gísla saga Súrssonar","Saga scholarship"]],
["sagas","hrafnkels-saga","HRAFNKEL","Hrafnkels Saga — Power, Humiliation, and Return","A compact saga about authority, law, pride, and political recovery.",
[["A powerful chieftain","Hrafnkell's control of his district is broken through legal action."],["The return of power","The story asks whether law can permanently change entrenched social power."]],
["Hrafnkels saga","Icelandic legal history"]],
["sagas","eirik-the-red-saga","ERIK THE RED","Saga of Erik the Red","A major source for Greenland, Vinland, conversion, and Atlantic exploration.",
[["A western saga","The text describes Greenland society and voyages toward North America."],["Use with care","It overlaps with but differs from the Saga of the Greenlanders, making comparison essential."]],
["Eiríks saga rauða","Vinland archaeology"]],
["sagas","saga-of-the-greenlanders","GREENLANDERS","Saga of the Greenlanders","One of the principal literary accounts of voyages from Greenland to North America.",
[["Multiple voyages","The saga describes several expeditions associated with Leif Erikson and others."],["History and memory","Archaeology confirms Norse presence in North America but not every detail in the story."]],
["Grænlendinga saga","L'Anse aux Meadows research"]],
["sagas","thaettir-short-tales","TALE","Þættir — The Short Tales","Short Icelandic narratives could be comic, violent, political, devotional, or sharply ironic.",
[["Small form, wide range","Þættir are shorter than full sagas but often preserve memorable characters and social situations."],["Court and travel","Many place Icelanders at foreign courts, where wit and reputation matter as much as strength."]],
["Morkinskinna","Flateyjarbók","Old Norse short-prose studies"]],
["sagas","hemskringla-guide","HEIMSKRINGLA","Heimskringla — Kings, War, and Memory","Snorri's great collection shaped later understanding of Norwegian royal history.",
[["A sweeping narrative","Heimskringla traces rulers across generations and combines prose with skaldic verse."],["Source and interpretation","It preserves important traditions while also reflecting thirteenth-century political and literary concerns."]],
["Heimskringla","Skaldic poetry","Snorri studies"]],
["sagas","saxo-and-norse-tradition","SAXO","Saxo Grammaticus and Norse Tradition","A Danish Latin historian preserved alternate versions of stories also known from Norse myth and legend.",
[["A different lens","Saxo wrote in Latin and often reshaped pagan material into historical narrative."],["Comparison matters","His versions can preserve valuable parallels while differing sharply from Icelandic sources."]],
["Gesta Danorum","Comparative myth studies"]],
["sagas","beowulf-and-the-north","BEOWULF","Beowulf and the Norse World","An Old English poem preserves heroic traditions that overlap with Scandinavian legend and archaeology.",
[["Not a Norse saga","Beowulf is Old English, but much of its story world is set among Danes, Geats, and Swedes."],["Shared heroic culture","Names, dynasties, feud patterns, and hall culture connect it to broader Germanic tradition."]],
["Beowulf","Scandinavian heroic legend","Migration-period archaeology"]],
["sagas","legendary-sagas-fornaldarsogur","LEGENDARY SAGAS","The Legendary Sagas","Dragons, ancient heroes, magic, monsters, and a mythic Scandinavian past.",
[["A different saga world","Fornaldarsögur are generally less realistic than family sagas and often take place in a remote heroic age."],["Still culturally important","They shaped later ideas of the Viking past and preserve traditions that mix folklore and literature."]],
["Fornaldarsögur Norðurlanda","Old Norse legendary-saga studies"]]
].map(([category,slug,tag,title,summary,sections,sources])=>({category,slug,tag,title,summary,sections,sources}));

const qaArticles=[
{
category:"mythology",slug:"giants-and-jotnar",tag:"JÖTNAR",title:"Giants and Jötnar — The Wild Powers Beyond the Gods",
summary:"Enemies, ancestors, spouses, rivals, and forces of the wild world — the jötnar are far more complicated than simple fantasy giants.",
sections:[
["Not just oversized monsters","The Old Norse word jötunn does not describe one uniform race of huge beings. Some jötnar are monstrous, some look fully human, some are wise, some are beautiful, and some marry or have children with gods."],
["The gods are entangled with them","Gods and jötnar are not two completely separate kinds of being. Odin descends from jötunn ancestry, Thor's mother Jörð is commonly treated as a giantess or jötunn figure, and several gods form relationships with jötnar."],
["Order and the outside world","Stories often place jötnar in Jötunheimr or in mountains, wilderness, and other spaces beyond the protected human and divine center. They frequently represent powers that the gods bargain with, steal from, marry, outwit, or fight."],
["Thor and the jötnar","Thor is the most famous opponent of giants, but even his stories are not simply good-versus-evil battles. Hospitality, contests, deception, cosmic boundaries, and dangerous exchanges often matter as much as brute force."],
["At Ragnarök","Some jötnar and related enemies stand against the gods during Ragnarök, but the mythology never reduces every jötunn to a member of one evil army. Their roles vary enormously from story to story."],
["A translation problem","English 'giant' is convenient but misleading because it makes size seem like the defining feature. Keeping the Old Norse term jötunn visible helps preserve the stranger, broader category found in the sources."]
],
sources:["Poetic Edda","Prose Edda","Skáldskaparmál","Vafþrúðnismál","Þrymskviða"]
}
];

const baseArticles=[...coreArticles,...moreArticles,...expansionArticles,...qaArticles];

export const articles=baseArticles.map(a=>{
  if(a.category==='mythology'&&a.slug===odinFeature.slug)return odinFeature;
  if(a.category==='mythology'&&a.slug===fenrirFeature.slug)return fenrirFeature;
  const extra=
    a.category==='mythology'?mythologyEnrichment[a.slug]:
    a.category==='history'?historyEnrichment[a.slug]:
    a.category==='runes'?runesEnrichment[a.slug]:
    a.category==='sagas'?sagasEnrichment[a.slug]:
    null;
  if(!extra)return a;
  return {...a,...extra,sections:[...a.sections,...extra.sections],sources:[...new Set([...a.sources,...extra.sources])]};
}).map(withReadingHelp);

export const byCategory=(category)=>articles.filter(a=>a.category===category);
export const findArticle=(category,slug)=>articles.find(a=>a.category===category&&a.slug===slug);


