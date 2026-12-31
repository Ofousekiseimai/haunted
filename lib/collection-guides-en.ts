/**
 * English introductions for the collection pages. Same rules as the Greek ones
 * (lib/collection-guides.ts): every statement comes from a linked record.
 * Written for readers abroad: the common English name first, the Greek word
 * next to it.
 */
import type { CollectionGuide } from "./collection-guides";

const EPE = "/etaireia-psychikon-ereynon";

const FOLKLORE: Record<string, CollectionGuide> = {
  vrikolakes: {
    title: "Greek vampires: {count} vrykolakas legends",
    description:
      "Vampires in Greece: {count} folklore records of the vrykolakas, with source and place. How the dead became vampires, how they were stopped, local names.",
    heading: "Greek vampires: the vrykolakas",
    lead: "The vampire of Greece is the vrykolakas (βρυκόλακας, also vourdoulakas): a dead person who finds no rest, leaves the grave, returns to house and village and troubles or harms the living. Here you will find {count} records of Greek vampires from Crete to Evros, taken from books, travellers and folklore collections, each with its source.",
    sections: [
      {
        heading: "How does someone become a vampire in Greek folklore?",
        body: [
          "The most widespread belief is that a corpse turns into a vampire if a cat jumps over it. It is found on [Samos](#105), in [Mesolakkia near Serres](#314) and in [Giatrades, Evros](#369). In [Vourvoura, Arcadia](#285), a dog, a hen or an enemy passing over the body was enough.",
          "Other traditions blame [a sinful life](#242) (Mykonos), funeral prayers that were not read properly ([Euboea](#107), [Chania](#244)), [blasphemy at the hour of death](#250) (Milos) or dying [without Holy Communion](#702) (Arta). On Chios they said that [people born on a Saturday](#693) become vampires.",
        ],
      },
      {
        heading: "How did Greeks protect themselves from vampires?",
        body: [
          "The dead were [never left alone](#115) (Hydra). On Samos a [tile engraved with IS XS NI KA](#111) was placed on the lips, in Kardamyla on Chios [a pentagram in the mouth](#692), and in Dadia, Evros, [gunpowder, garlic and mustard](#361). On Rhodes a [bramble branch](#710) was tied round the waist of a woman who died within forty days of giving birth.",
          "If the dead person had already turned, people poured [vinegar on the grave](#109) (Euboea), dropped [fire through a hole in the tomb](#370) (Evros) or used [boiling oil](#306) (Alistrati, Serres). Because a vrykolakas cannot cross salt water, on [Lesbos](#340) the bones were moved to a small island, and a bishop was said to have sent all the vampires of [Hydra](#303) to Therasia, next to Santorini.",
        ],
      },
      {
        heading: "Local names for the Greek vampire",
        body: [
          "In [Crete](#294) and on [Rhodes](#339) it is the katachanas, on [Tinos](#203) and [Mykonos](#242) the vourvoulakas, on [Chios](#492) the vourvoullakos, on [Amorgos](#243) the vroukolakos, in [Arachova](#251) the vourdolakas, on [Symi](#255) the varvalakas and on [Kythira](#108) the lampasma or lampastro.",
        ],
      },
      {
        heading: "Historical accounts of vampires in Greece",
        body: [
          "Greek vampires were described by [Leo Allatius](#301), writing about Chios in the 17th century, [Paul Lucas](#338) on Corfu in 1704, [Robert Pashley](#294) on Crete in 1837 and [Nikolaos Dragoumis](#117) on Naxos. [Dimitris Ainian](#116), a fighter of the 1821 revolution, preserved a story from Phthiotis dated 1850.",
          "The belief reached the newspapers of the 20th century. In 1953 the villagers of [Steiri, Boeotia](/efimerides/fainomena/prepei-na-kaei-o-vrykolakas-steiri-1953), asked for a vampire to be burned so that the village could have peace, and in 1926 Angelos Tanagras commented on the [phenomena of Amfilochia](/etaireia-psychikon-ereynon/arthra-dialexeis/tilekinisia-vrykolakes-perierga-fainomena-amfiloxias-1926). For the people who could fight them, see the [Saturday-born vampire slayers and healers](/laografia/zoudiaredes).",
        ],
      },
    ],
  },
  neraides: {
    title: "Nereids: {count} Greek fairy legends (neraides)",
    description:
      "The fairies of Greece: {count} folklore records of nereids (neraides), with source and place. Where they live, what they do to people, the fairy's kerchief.",
    heading: "Nereids: the fairies of Greek folklore",
    lead: "The fairies of modern Greece are the neraides (νεράιδες), heirs in name to the ancient Nereids: beautiful women, usually dressed in white, who live in rivers, springs, wells and caves. They love music and dance, and meeting them can bring a gift, an illness or death. We have gathered {count} stories from all over Greece, each with its source.",
    sections: [
      {
        heading: "Where and when do the nereids appear?",
        body: [
          "Near water. In [Viannos, Crete](#211), “every river and every ditch has its nereids”, on [Mykonos](#214) they wash clothes in the ravine and on [Samos](#79) they come out of the well at midnight. On [Lesbos](#209) they appear only at noon, and on [Symi](#210) in summer, mostly in August.",
          "Very often they hide in the whirlwind. On [Zakynthos](#169) it was said to be a nereid wedding, and anyone caught near it had to cry “Kalomoires!” (“women of good fortune”).",
        ],
      },
      {
        heading: "What happens to people who meet them?",
        body: [
          "The nereids make them [dance until dawn](#79), take [their voice](#342) if they answer the call (Ioannina), or carry them off, like the [hunter of Mount Hymettus](#300) and the [lyre player of Samos](#75). In Crete, thin and pale children were called [“nereid-licked”](#227).",
          "They can also do good. On [Sikinos](#208) they taught a man to play the lyre like no one else, in the [Messara plain](#223) the lyre player waits for them at midnight at the crossroads, and the water in the [cave of Mount Bourinos](#220) cures every illness. On Rhodes the sign of [the cross](#320) keeps them away.",
        ],
      },
      {
        heading: "The fairy's kerchief and marriages with mortals",
        body: [
          "A man who steals a nereid's kerchief makes her his wife, until she finds it again. The story is told in [Didymoteicho](#379), while in the Nafpaktia region the [Sinosotiraioi family](#270) believed that it descended from a nereid. From Crete comes the [lyre player who loved a nereid](#298) at the Neraidospilios cave.",
        ],
      },
      {
        heading: "Local names",
        body: [
          "Anerades on [Rhodes](#319) and [Nisyros](#353), Aloustines on [Symi](#210), Gialoudes on [Mykonos](#214), niragides on [Lesbos](#209), naragides on [Chios](#216), Kalotyches in [Kozani](#331). Related beings are the [xotika](/laografia/ksotika), the [aerika](/laografia/aerika) and the [lamias](/laografia/lamies).",
        ],
      },
    ],
  },
  stoixeia: {
    title: "Haunted places in Greece: the stoicheia legends",
    description:
      "{count} legends of haunted places in Greece: spirits (stoicheia) bound to houses, bridges, wells and trees, spirit battles and hidden treasure, with sources.",
    heading: "Haunted places and spirits of Greece: the stoicheia",
    lead: "In Greek tradition a stoicheio (στοιχειό) is a spirit bound to a place: a house, a bridge, a well, a tree or a whole village. According to the folklorist [Nikolaos Politis](#83), these spirits are the souls of murdered people or animals that stay where their blood was spilled. Here you will find {count} records from all over Greece.",
    sections: [
      {
        heading: "House spirit or haunted house: what is the difference?",
        body: [
          "The stoicheio of a house is usually [a good spirit that protects the people who live there](#90), and such a house is not called haunted. In [Vourvoura, Arcadia](#288), it takes the form of a harmless snake, and killing it is a grave impiety. Very different are the stories of the [cursed house of Kyparissia](#91) and of the [house in Athens that occupied the newspaper Estia in 1895](#92).",
        ],
      },
      {
        heading: "Haunted bridges, trees and wells",
        body: [
          "The [bridge near Tyrnavos](#186), tradition says, stood firm only when the master builder's wife was made its spirit. In [Kozani](#176) great old trees are considered haunted, and on Rhodes whoever cut the [oak of Archangelos](#325) died within three days. In Apeiranthos on Naxos, the spirit of a well is [a cat that weaves](#181).",
        ],
      },
      {
        heading: "Battles of spirits and hidden treasure",
        body: [
          "Every village has its own spirit, and the village's fortune depends on it. At [Feneos in Corinthia](#95), [Avorani](#273) and [Krokyleio](#274) the spirits fight one another. On Samos [three spirits guard a cauldron full of gold](#101).",
          "Among the strangest figures are the [Chiliantrissa of Symi](#192), the [Anaskelades of Crete](#207) and the [Tentzerakis of Messenia](#183). For reports from the press, see [paranormal phenomena in old Greek newspapers](/efimerides/fainomena).",
        ],
      },
    ],
  },
  kalikatzaroi: {
    title: "Kallikantzaroi: {count} legends of Greek goblins",
    description:
      "Kallikantzaroi, the Christmas goblins of Greece: {count} folklore records with source and place. When they come, the tree of the earth, how to drive them away.",
    heading: "Kallikantzaroi: the Christmas goblins of Greece",
    lead: "The kallikantzaroi (καλικάντζαροι) are the goblins of the Twelve Days: they climb up to the world at Christmas, enter houses through the chimney and leave at Epiphany, when the waters are blessed. The rest of the year they saw at the tree that holds up the earth. Here you will find {count} traditions about them from all over Greece.",
    sections: [
      {
        heading: "What do the kallikantzaroi do?",
        body: [
          "In [Vourvoura, Arcadia](#200), they cut at the tree of the earth all year and find it whole again when they return after Epiphany. In [Karditsa](#205) they gnaw the pillars that hold up the sky. In [Pythio, Evros](#383), they are described as little black men with white hair and caps.",
          "In [Nafpaktos](#202) they spill the water and scatter the flour. In [Praggi](#348) they stop travellers, ask them strange questions and, if they like the answers, give them gold coins.",
        ],
      },
      {
        heading: "How do you keep them away?",
        body: [
          "With fire, ash and holy water. In [Petries, Euboea](#51), ash was scattered around the house, in [Sitaria, Evros](#374), a cedar branch was put on the door, and on [Chios](#696) a sieve was placed in the fireplace, so that the goblin would lose his time counting the holes.",
        ],
      },
      {
        heading: "Local names",
        body: [
          "Lykokatzaraioi in [Arcadia](#200), pagana in [Nafpaktos](#202), karkantsaloi in [Karditsa](#205), karkatzelia in [Evros](#366), kapsouria in [Zagori](#347), katsikantarides on [Chios](#696), kallivrousides on [Andros](#291), kalispousides on [Samos](#64), Kaoi on [Rhodes](#322).",
        ],
      },
    ],
  },
  lamies: {
    title: "Lamia and strigles in modern Greek folklore",
    description:
      "Lamias and strigles, the man-eaters and witches of Greek folklore: {count} records with source and place. Who they are, what they do and where they appear.",
    heading: "Lamias and strigles",
    lead: "The lamia (λάμια, also lamna) of Greek folk tradition is a man-eating female creature that lives in wells, trees and water. The strigla is usually an old woman given over to magic, who harms women and children. The collection has {count} records.",
    sections: [
      {
        heading: "Lamias",
        body: [
          "In [Koropi](#231) a lamna came out of a well and drank the blood of animals, and in [Gardiki, Phthiotis](#230), one sat at night in a hollow tree. [G. F. Abbott](#337) links the Lamia with the [dragon](/laografia/drakontes), as its relative or wife; her greed gave Greek the phrase “to eat like a Lamia”. In Athens the [Mora](#238), which presses on sleepers, was also thought to be a lamna.",
        ],
      },
      {
        heading: "Strigles",
        body: [
          "The [definition preserved by Nikolaos Politis](#232) describes them as poor old women who make powders and ointments. In [Lasta, Gortynia](#234), there were three immortal ones who shared one tooth, one ear and one eye. [Prasteio in Messenia](#236) was called Stringlochori, the village of strigles, and on [Rhodes](#321) people spoke of women who strangle babies on the nights of the forty days before Christmas.",
        ],
      },
    ],
  },
  fantasmata: {
    title: "Greek ghost stories: legends from the villages",
    description:
      "Ghost stories from Greece: {count} folklore records from Arcadia, Messenia, Ioannina and Evros, with source and place.",
    heading: "Ghosts in Greek folklore",
    lead: "In Greek folk narratives ghosts come out after midnight, in deserted houses, springs and country chapels, sometimes in human form and sometimes as animals. Here you will find {count} records with their sources.",
    sections: [
      {
        heading: "What the records say",
        body: [
          "In [Vourvoura, Arcadia](#292), ghosts are usually harmless and appear as people, donkeys, goats or dogs. In [Savra, Evros](#362), a dead person becomes a toulousoumi, a ghost, if a cat passes over the body, and on the eve of Ascension Day people [tried to see their dead with a mirror in a well](#363).",
          "In Messenia the [Pariorites](#334) knock on the doors of those who quarrel at night, and in the mountains of Ioannina voices are heard from the [koudounotrypes](#341), the “bell holes”. For related traditions see the [stoicheia](/laografia/stoixeia) and the [vampires](/laografia/vrikolakes).",
        ],
      },
    ],
  },
  daimones: {
    title: "Greek demons: spirits of wind, water and sleep",
    description:
      "Demons of Greek folklore: {count} records of Vrachnas and Mora, the demons of nightmares, wind spirits, whirlwind demons and house demons, with sources.",
    heading: "Demons in Greek folklore",
    lead: "In folk belief demons were not only the devil of the Church, but a crowd of spirits of the air, the water, sleep and the house. The collection has {count} records from all over Greece.",
    sections: [
      {
        heading: "Demons of wind and water",
        body: [
          "The whirlwind gives them away: in [Agrinio](#173) Koutsogiannis, the master of the demons, spins inside it, and in [Sitaria, Evros](#375), it was driven off by saying a charm three times. In Grevena people feared the [Anemikes](#329) of March. In Dilofo, Kozani, the sick left a spoon at the spring for the [Xoneria](#330).",
        ],
      },
      {
        heading: "Vrachnas and Mora: the demons of sleep",
        body: [
          "In Sfakia, Crete, the nightmare has a name: [Vrachnas](#266), who seizes light sleepers. The Sarakatsani of Ioannina call it [Mora](#344) and avoid sleeping on mountain passes.",
        ],
      },
      {
        heading: "Demons of the house and the flocks",
        body: [
          "The [ntelesimi](#3) is a demon of the house, the [Koloupanas](#268) of Nafpaktia destroys sheep, and on Mount Parnassus shepherds spoke of a [goat in human form](#305). On Zakynthos a [little devil in a tall hat](#189) strolled through the village every night.",
        ],
      },
    ],
  },
  aerika: {
    title: "Aerika: the air spirits of Greek folklore",
    description:
      "What are the aerika, the air spirits of Greek folklore? {count} records from Euboea, Serres, Giannitsa, Chalkidiki and Evros, with source and place.",
    heading: "Aerika: air spirits of Greek folklore",
    lead: "Aerika (αερικά) are the spirits of the air, which change shape, vanish suddenly and can bring illness. The collection has {count} records from Euboea, Macedonia and Thrace.",
    sections: [
      {
        heading: "What form do the aerika take?",
        body: [
          "In [Giannitsa](#312) an aeriko teased the mules of a caravan in the form of a spotted dog, in [Galatista, Chalkidiki](#313), it was a goat, and in [Raptaioi, Euboea](#1), a “Wolf” that tears the flock apart. In [Isaakio, Evros](#384), they were linked with a strange fire.",
          "In [Nigrita, Serres](#310), even chronic fever was blamed on them. In the same area, when a whirlwind rose, people whispered [“Alexander the Great lives, he lives and reigns”](#311). See also the [nereids](/laografia/neraides) and the [demons](/laografia/daimones).",
        ],
      },
    ],
  },
  drakontes: {
    title: "Greek dragons: legends of dragons and slayers",
    description:
      "Dragons in Greek folklore: {count} legends from Kefalonia, Boeotia, Syros, Rhodes and Epirus, with source and place. Dragons, dragon slayers and dragon caves.",
    heading: "Dragons and dragon slayers in Greece",
    lead: "The dragon (drakos, δράκος) of Greek tradition does not have one form: it is sometimes [an enormous snake and sometimes a giant in human shape](#4). Here you will find {count} records of dragons and dragon slayers.",
    sections: [
      {
        heading: "Dragon legends by place",
        body: [
          "On [Kefalonia](#6) a report of 1509 speaks of two brothers who killed the dragon. Near [Arachova](#177) the dragon of Koumaria swallowed people, on [Syros](#178) one nested in the cave Drakolakkos, and on [Rhodes](#317) three dragons threw a stone to one another.",
          "On Euboea dragons are connected with the [dragon houses of Mount Ochi](/laografia/drakospita). The legends of the [giants](/laografia/gigantes) are closely related.",
        ],
      },
    ],
  },
  drakospita: {
    title: "Dragon houses of Euboea: the legend of Mount Ochi",
    description:
      "The dragon houses (drakospita) of Euboea in local legend: villagers' tales of the stone building on Mount Ochi, the dragon's footprint and two mighty brothers.",
    heading: "The dragon houses of Euboea",
    lead: "In southern Euboea, drakospito (δρακόσπιτο, dragon house) is the name of the building of large hewn stones on Mount Ochi, which tradition attributes to dragons. The locals even pointed out [the dragon's footprint on the stone](#7).",
    sections: [
      {
        heading: "Who were the dragons of Mount Ochi?",
        body: [
          "According to one account they were [two brothers of enormous strength](#8), one in Myloi and the other in Lenosaioi, who threw boulders to show which of them was stronger. For dragons from other places, see [dragons and dragon slayers](/laografia/drakontes).",
        ],
      },
    ],
  },
  gigantes: {
    title: "Giants of Greek folklore: the Sarantapichoi",
    description:
      "Legends of giants in Greece: the forty-cubit Sarantapichoi of Crete and Rhodes and the Giants' Nest of Zakynthos, with source and place.",
    heading: "Giants in Greek folklore",
    lead: "In many parts of Greece people said that enormous men lived before us, the Sarantapichoi (Σαραντάπηχοι), “forty cubits tall”. Their traces were recognised in ancient tombs and old forests.",
    sections: [
      {
        heading: "The Sarantapichoi and the Giants' Nest",
        body: [
          "In [Crete](#13) the Sarantapichoi perished in the Flood. On [Rhodes](#315) people showed, near Kalythies, the ancient tomb of a young man forty metres tall. On [Zakynthos](#12) the giants are forest spirits, and their “nest” is at Romiri.",
        ],
      },
    ],
  },
  ksotika: {
    title: "Xotika: sprites and spirits of rural Greece",
    description:
      "Xotika, the sprites of Greek folklore: records from Euboea, Zakynthos and Lidoriki, with source and place. What people feared and how they protected themselves.",
    heading: "Xotika: the sprites of Greek folklore",
    lead: "In folk speech a xotiko (ξωτικό) is any being that lives outside the human world: in rivers, mills and pastures. The word is often used for the nereids too.",
    sections: [
      {
        heading: "Sprites of rivers, mills and flocks",
        body: [
          "At the river [Kamaratsi on Euboea](#65), passers-by said the Creed so that the xotika would not take their voice. On [Zakynthos](#206) a xotiko lay in wait for anyone coming back from the mill, and in Lidoriki the [ntevetsikas](#269) brought ruin to the sheep in the form of an animal. See also the [nereids](/laografia/neraides) and the [aerika](/laografia/aerika).",
        ],
      },
    ],
  },
  limnes: {
    title: "Lake monsters of Greece: legends of lakes and rivers",
    description:
      "Lake monsters in Greece: the beast of Lake Trichonida, the Itavros of Kopaida, the Acheloos and Lake Feneos. {count} legends with their sources.",
    heading: "Lake monsters and river legends of Greece",
    lead: "At several Greek lakes and rivers people heard unexplained roars and spoke of a beast hidden in the water. The {count} records of the collection come from 19th-century newspapers and older sources.",
    sections: [
      {
        heading: "The beast of Lake Trichonida and the Itavros",
        body: [
          "In 1895 the newspaper Asty wrote about [terrible roars in Lake Trichonida](#67). At [Lake Kopaida](#68) the sound was called Itavros. The same sound was heard at the river [Louros](#69) and at the mouth of the [Mornos](#70), and was taken as an omen of evil.",
          "At the mouth of the [Acheloos](#71) tradition speaks of a water monster that appeared in 1795, while for the [lake of Feneos](#72) there are old references to fish-shaped creatures.",
        ],
      },
    ],
  },
  moires: {
    title: "The Fates (Moirai) in modern Greek folklore",
    description:
      "The three Fates in Greek folk belief: when they decide a newborn's life and how people pleased them. Records from Euboea, Arachova, Aegina, Amfissa and Evros.",
    heading: "The Fates in Greek folklore",
    lead: "The Moirai (Μοίρες), the Fates, did not stay in ancient mythology. In later folk belief they are three women who enter the house of a newborn at night and decide its life.",
    sections: [
      {
        heading: "When do the Fates come, and what do they do?",
        body: [
          "In [Sitaria, Evros](#373), they come on the third day after the birth and give the child its destiny. In [Velousia, Euboea](#73), a grandmother stayed awake and heard them say that the girl would drown at the age of twelve.",
          "In [Arachova](#239) they were imagined as old women with big teeth, on [Aegina](#240) as sisters who live in a palace at the edge of the world, and in [Amfissa](#241) as women with golden hair who bathe at the springs before dawn.",
        ],
      },
    ],
  },
  telonia: {
    title: "Telonia: spirit lights and night demons of Greece",
    description:
      "What are the telonia? Demonic lights on ships' masts, unbaptised children and night spirits: {count} records from Samos, Tinos, Athens and Crete, with sources.",
    heading: "Telonia in Greek folklore",
    lead: "Sailors gave the name telonia (τελώνια) to the lights seen on masts in bad weather, known elsewhere as St Elmo's fire, but the word is also used for night spirits that trouble travellers. Older scholars divided them into [three kinds](#103).",
    sections: [
      {
        heading: "Telonia at sea and on land",
        body: [
          "On [Tinos](#174) they fall into the sea with the whirlwind, climb the rigging like stars and fill the ropes. To drive them away, sailors [made the ship's pigs squeal](#175).",
          "In [Crete](#197) it is unbaptised babies that become telonia, small demons with black wings. On [Samos](#104) a man picked up from the stream a child that was not human. The [chamodrakia and smerdakia](/laografia/xamodrakia) are related beings.",
        ],
      },
    ],
  },
  xamodrakia: {
    title: "Chamodrakia and smerdakia: demons of the flocks",
    description:
      "The chamodraki and the smerdaki of Greek folklore: demons of the flocks, night flames and souls of unbaptised children. {count} records with source and place.",
    heading: "Chamodrakia and smerdakia",
    lead: "The chamodraki (χαμοδράκι) and the smerdaki (σμερδάκι) are the shepherds' demons, known mainly in the Peloponnese. They appear as small animals, children or flames and strike the flocks. The collection has {count} records.",
    sections: [
      {
        heading: "Where do they come from, and what do they do?",
        body: [
          "In [Lagkadia, Arcadia](#198), it was said that unbaptised children become smithrakia and that only people with second sight can see them. In [Lasta](#119) chamodrakia are the flames over marshes and cemeteries, and in [Vresthena](#199) such a fire moved ahead of a traveller without leaving ash.",
          "In [Tripoli](#194) people believed that the smerdaki cannot be killed, and that whoever fights it falls ill or dies. In [Zagori](#121) it was driven off with the smoke of old shoes. On the name, see the [etymology of Nikolaos Politis](#118).",
        ],
      },
    ],
  },
  zoudiaredes: {
    title: "Greek vampire slayers: Saturday-born and healers",
    description:
      "The people who fought vampires and spirits in Greek folklore: the zoudiarides of Elis, the Saturday-born Savvatianoi of Macedonia and the healers of Samos.",
    heading: "Vampire slayers and healers of Greek folklore",
    lead: "Against spirits and vampires, tradition set people with a special power: the zoudiarides (ζουδιάρηδες), who fought the “zoudia”, and the Savvatianoi (Σαββατιανοί), who were born on a Saturday and saw what others could not.",
    sections: [
      {
        heading: "Who were they, and what did they do?",
        body: [
          "In [Elis](#97) the zoudiaris was called when sudden deaths struck the village, to drive out the evil spirit. The zoudiarides also took part in the [battles of the spirits](#96).",
          "The [Savvatianos of Sochos](#307) destroyed a vampire, and in [Mesolakkia, Serres](#308), it was said that he owes his power to a little dog that follows him. In [Pagondas on Samos](#114) a healer walked round the cemetery three times with three oxen. See also the traditions about [vampires](/laografia/vrikolakes) and [haunting spirits](/laografia/stoixeia).",
        ],
      },
    ],
  },
};

const SOCIETY: Record<string, CollectionGuide> = {
  "medium-etaireias": {
    title: "Greek mediums of the Society for Psychical Research",
    description:
      "The mediums of the Greek Society for Psychical Research, 1925–1964: Konstantia Nikolaidou, Kleio Georgiou, Eleni Kikidou, Eleni Zakynthinou. {count} records.",
    heading: "Mediums of the Greek Society for Psychical Research",
    lead: "The Greek Society for Psychical Research of [Angelos Tanagras](/aggelos-tanagras) looked for mediums, trained them and presented them to the public. The collection has {count} newspaper reports and advertisements about these people and their experiments.",
    sections: [
      {
        heading: "Famous mediums of interwar Greece",
        body: [
          "[Konstantia Nikolaidou](#720) was presented in 1925 as “the lady who reads our thoughts”. The newspapers wrote that [Kleio Georgiou](#728) moved a magnetic needle, and in 1937 she received the Society's [telekinesis prize](#737). The press called [Konstantina of Heraklion](#724) the most powerful medium in Greece.",
          "[Eleni Kikidou](#441) appeared in 1933, and [Elpiniki Athanasopoulou](#725) was only fourteen. In 1939 the papers wrote about two [thefts](#739) in which the victims asked Eleni Zakynthinou and Elpida Pavlatou for help.",
        ],
      },
      {
        heading: "How reliable were they?",
        body: [
          `Tanagras himself warned that [what mediums say is not always proven truth](${EPE}/arthra-dialexeis/tanagras-gia-ta-medium-1934) and denounced the [epidemic of false mediums](${EPE}/arthra-dialexeis/epidimia-psevdomedium-1934). We publish the texts as they were printed, as historical documents.`,
        ],
      },
    ],
  },
  "erevnes-fainomena": {
    title: "Greek poltergeist, telekinesis and telepathy cases",
    description:
      "Poltergeists, telekinesis, telepathy and haunted houses in Greece: {count} cases examined by the Greek Society for Psychical Research, with source and date.",
    heading: "Telekinesis and telepathy: cases of the Society",
    lead: "From the 1920s the Greek Society for Psychical Research examined cases of telekinesis, telepathy and haunted houses, what we would now call poltergeist cases, all over Greece. Here you will find {count} records from the newspapers and magazines of the time.",
    sections: [
      {
        heading: "Poltergeists and haunted houses",
        body: [
          "The cases include the [phenomena of Lamia](#139) and of [Rouf](#443) in 1929, the [stone-throwing in Tampouria, Piraeus](#448), in 1932 and the [servant girl of Thasos](#439) in 1938, whom Tanagras considered an exceptional medium. About the [house at Vythos, Kozani](#437), in 1952 he explained that it had nothing to do with vampires or spirits. The oldest lecture in the collection, on [“haunted houses”](#257), was given in 1924.",
        ],
      },
      {
        heading: "Cases of telepathy",
        body: [
          "Tanagras's articles of the 1950s describe the cases of [Fokion Negris](#422), [Colonel Tzavellas](#392) and [Christovasilis and his horse](#394), as well as [premonitions in dreams](#404). See also the [telepathy experiments](/etaireia-psychikon-ereynon/peiramata) and the [paranormal phenomena in the newspapers](/efimerides/fainomena).",
        ],
      },
    ],
  },
  "arthra-dialexeis": {
    title: "Greek psychical research: articles and lectures",
    description:
      "Telepathy, clairvoyance, psychometry, suggestion: {count} articles, lectures and interviews of Angelos Tanagras and the Greek Society for Psychical Research.",
    heading: "Articles and lectures of the Society",
    lead: "The collection has {count} articles, lectures and interviews from the Greek press, from 1925 to 1959. Most of them are by [Angelos Tanagras](/aggelos-tanagras) or concern his work at the Greek Society for Psychical Research, including his theory of psychobolia and the evil eye.",
    sections: [
      {
        heading: "The main subjects",
        body: [
          "On telepathy: [various forms of telepathy](#408), [what telepathic suggestion is](#407) and [experimental telepathy](#764). On clairvoyance: [the difference between clairvoyance and telepathy](#403). On psychometry: [psychometric phenomena](#410). For a short overview, see the [categories of psychical phenomena](#459) of 1931.",
        ],
      },
      {
        heading: "Spiritualism, false mediums and charlatans",
        body: [
          "Tanagras considered spiritualism [an unproven hypothesis](#154) and attributed the phenomena to faculties of the living. He warned against the [charlatans of spiritualism](#718) and asked for the [intervention of the police](#500). See also [spiritualism in the newspapers](/efimerides/pnevmatismos).",
        ],
      },
    ],
  },
  peiramata: {
    title: "Greek telepathy experiments, 1925–1948",
    description:
      "Telepathy experiments between Athens and London, Vienna and Tübingen, psychometry and suggestion: {count} reports on the Greek Society for Psychical Research.",
    heading: "Experiments of the Greek Society for Psychical Research",
    lead: "The Greek Society for Psychical Research organised thought-transference experiments between Athens and other European cities, as well as experiments in psychometry and suggestion. The {count} reports of the collection describe them as the press of the time presented them.",
    sections: [
      {
        heading: "Long-distance telepathy",
        body: [
          "In 1932 there were experiments between [Athens and London](#727), in 1933 a [transmission of music between Athens and Tübingen](#730), in 1937 a [transmission of drawings between Athens and Vienna](#735), and in 1938 the [first telepathic group](#716) was presented.",
        ],
      },
      {
        heading: "Mediums and the police",
        body: [
          "In 1934 mediums were tested in front of police officers with [staged crimes](#476), and in 1948 Tanagras demonstrated [post-hypnotic suggestion at the police academy](#740). For the history of the Society, see the [1928 interview](#726).",
        ],
      },
    ],
  },
};

const PRESS: Record<string, CollectionGuide> = {
  fainomena: {
    title: "Paranormal phenomena in Greece: old press reports",
    description:
      "Paranormal phenomena in Greece: {count} press reports of haunted houses, poltergeists, ghosts and telekinesis, 1870–1967, with newspaper and date.",
    heading: "Paranormal phenomena in Greece",
    lead: "Houses stoned by an invisible hand, ghosts, visions and furniture that moved on its own: Greek newspapers returned to such stories again and again. We have gathered {count} reports and records of paranormal phenomena in Greece, with their date and source.",
    sections: [
      {
        heading: "Poltergeists and haunted houses in Greece",
        body: [
          "Mysterious stone-throwing was recorded in Athens, on [Athinas Street](#142) in 1873 and on [Sina Street](#143) in 1893, in [Piraeus](#145) in 1909, on [Zakynthos](#468) in 1933 and in [Volos](#488) in 1953. In 1906 a haunted house upset the [Vavoula district](#447) of Athens.",
        ],
      },
      {
        heading: "Telekinesis, ghosts and vampires",
        body: [
          "Telekinetic phenomena were reported from [Kallithea](#438) in 1931 and [Drapetsona](#455) in 1937. In Thessaloniki the papers spoke of the [white ghost of Depo](#470), in the Saronic Gulf of a [phantom caique](#496), and in Steiri, Boeotia, of a [vampire](#454) in 1953.",
          "Many of these cases were examined by the [Greek Society for Psychical Research](/etaireia-psychikon-ereynon). You can also see them on the [map of paranormal Greece](/chartis-efimerides).",
        ],
      },
    ],
  },
  mageia: {
    title: "Witches and magic in Greece: old press reports",
    description:
      "Greek witches, sorcerers, fortune tellers and black magic rituals: {count} press reports from 1893 to the present day, with source and date.",
    heading: "Witches and magic in the Greek press",
    lead: "From early on, the newspapers followed the witches and sorcerers of Athens and Piraeus: their arrests, their trials and their clients. The collection has {count} reports, from 1893 to the present day.",
    sections: [
      {
        heading: "Witches of old Athens and Piraeus",
        body: [
          "The cases include the [witch of Piraeus](#714) in 1908, the [“egg witch” of Thiseio](#745) in 1925 and [her trial](#746) in 1926, and the [witch of Ilioupoli](#704) in 1955. In 1933 the newspapers wrote of [a thousand sorcerers and witches](#510) in Athens and Piraeus.",
        ],
      },
      {
        heading: "Black magic rituals in recent years",
        body: [
          "The later reports concern black magic rituals or the traces they left, as in [Volos](#503) in 1992, [Chalkida](#502) in 1994 and [Naousa](#166) in 2015. For criminal cases, see the collection [crimes](/efimerides/egklimata).",
        ],
      },
    ],
  },
  egklimata: {
    title: "Occult crimes in Greece: cases from the press",
    description:
      "Crimes that the Greek press linked to magic, occultism or satanism: {count} reports from 1924 to the present day, with source.",
    heading: "Crime and the occult in Greece",
    lead: "Here you will find {count} reports of criminal cases that the Greek press linked to magic, occultism or satanism. We convey what was written at the time. Such a link does not mean that it was proven.",
    sections: [
      {
        heading: "From the interwar years to today",
        body: [
          "The older cases include the [murder of the grocer Vastardis](#511) by his wife in 1924, with witches in the foreground, the [bloodshed over the earnings of a medium](#453) in 1934 and the [matricide in Meliki](#477) in 1940. Of the later ones, the case of the [satanists of Pallini](#256) is the best known. See also the collection [witches and magic](/efimerides/mageia).",
        ],
      },
    ],
  },
  pnevmatismos: {
    title: "Spiritualism and seances in Greece, 1884–1969",
    description:
      "Spiritualism, seances and talking to the dead in the Greek press from 1884 to 1969: {count} reports with source and date.",
    heading: "Spiritualism in the Greek press",
    lead: "Spiritualism is the belief that the dead can communicate with the living, usually through a medium. The {count} reports of the collection show how the Greek press treated it from 1884 to 1969.",
    sections: [
      {
        heading: "From the poets of 1891 to spirit photographs",
        body: [
          "The oldest item is the [letter of Th. Dominos to Akropolis](#759) in 1884. In 1891 the newspaper Asty wrote about [poets holding seances](#760), and in 1935 a series of articles appeared on [communication with the dead](#472), with an [interview with Angelos Tanagras](#473). In 1969 the papers showed [photographs of “spirits”](#769).",
          "[Tanagras](/aggelos-tanagras) disagreed with the spiritualists and attributed the phenomena to faculties of the living.",
        ],
      },
    ],
  },
};

export const ENGLISH_GUIDES: Record<string, Record<string, CollectionGuide>> = {
  laografia: FOLKLORE,
  "etaireia-psychikon-ereynon": SOCIETY,
  efimerides: PRESS,
};
