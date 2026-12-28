// The stock, in the order it stands on the shelves. name is what the box says; players and keys were checked in each game's own README; the word after them is the kind of box (js/formats.js). No two neighbours share one.
import { FORMATS } from "./formats.js";
const at = (p) => "https://saulofilho.github.io/" + p + "/";
export const SECTIONS = [
  { id: "sports", name: "SPORTS", ink: "#d8242c" },
  { id: "action", name: "ACTION", ink: "#1c48c8" },
  { id: "table", name: "TABLES AND MYSTERY", ink: "#0c8a4c" },
];
const g = (id, name, section, url, players, on, about, more) => ({ id, name, section, url, players, on, box: { ...FORMATS[on], ...more?.card }, about, soon: more?.soon });
export const GAMES = [
  g("big-skates", "BIG SKATES", "sports", at("big-skates"), "1-2", "drive", "Hockey the way it was in 1994. The goalie is good, so make him move: pass across and hit it first time."),
  g("big-gloves", "BIG GLOVES", "sports", at("big-gloves"), "1-2", "atari", "Boxing from the side, one ring. Slip, counter, keep your distance. Make a boxer and get past ten men.", { card: { side: "#5c1018", top: "#8c1c2c" } }),
  g("big-sneakers", "BIG SNEAKERS", "sports", at("big-sneakers"), "1-2", "sixty", "Basketball, five a side. Hold to shoot, let go at the top: a real ball meets a real ring. Three in a row and it catches fire."),
  g("megavolley", "MEGAVOLLEY", "sports", at("megavolley"), "1-2", "drive", "Volleyball from the side, six a side. Dig, set and spike on a tour of seven halls."),
  g("big-helmets", "BIG HELMETS", "sports", at("BIG-HELMETS"), "1", "super", "Football seen from above, eleven a side. Eight clubs, twelve plays, rain, snow and a cup that is saved between games."),
  g("match-point", "MATCH POINT", "sports", at("MATCH-POINT"), "1-2", "tape", "Tennis on a blue court in a garden, late in the afternoon. Five shots, five courts, and the score painted on the grass."),
  g("longer-dog", "LONGER DOG", "action", at("LONGER-DOG"), "1", "atari", "Snake, with a dachshund. She digs the garden for bones, balls and kittens, and every find makes her longer."),
  g("paper-dog", "PAPER DOG", "action", at("paper-dog"), "1", "tape", "A dog on a bicycle does the paper round. Seven days, twenty houses and a lot of windows."),
  g("hound-exe", "HOUND.EXE", "action", at("hound-exe"), "1", "disk", "A 1-bit action metroidvania. The hound sniffs through an infected computer, folder by folder, down to the kernel. Still being made.", { soon: true }),
  g("nobody-jumped", "NOBODY JUMPED", "action", at("nobody-jumped"), "1", "super", "In 1958 a film said lemmings jump into the sea. They do not. Send the film crew home with nothing, in nine takes."),
  g("fox-three", "FOX THREE", "action", at("f14"), "1", "disc", "The F-14 Tomcat. Six Phoenix, six targets, sixty miles away. Then you still have to land on the carrier."),
  g("learn-to-fly", "LEARN TO FLY", "action", at("learn-to-fly"), "1", "drive", "Eight working cockpits, from the A320 to the Super Tucano, with a guide that shows one control at a time and waits for you."),
  g("high-water", "HIGH WATER", "action", at("high-water"), "1", "sixty", "Nine scenes of water to play with: a pool, the sea, a reef, portals, and a hockey table where every move makes waves."),
  g("oss", "OSS", "table", at("oss-chess"), "1-2", "tape", "Samurai chess. All the rules, and every capture is a duel. There are thirty, and both sides bow first."),
  g("mesa-de-lata", "MESA DE LATA", "table", at("mesa-de-cartas"), "1", "super", "Five Brazilian card games in a corner bar: truco, solitaire, escopa, pife and buraco. The animals on the cards play with you."),
  g("house-money", "HOUSE MONEY", "table", at("HOUSE-MONEY"), "1", "atari", "Three casinos, six games and a crew of thirteen. Play chips only.", { card: { side: "#1c1c22", top: "#3c3c48" } }),
  g("bury-me-twice", "BURY ME TWICE", "table", at("bury-me-twice"), "1", "drive", "Horror pinball. The ball is a skull, the flippers are bones and the drain has teeth. Break three seals, then the heart."),
  g("tilt", "TILT", "table", at("cold-case-fm1/tilt"), "1", "disc", "Noir pinball in one bit and one red. Six scenes, one night, one man on the run. Whatever is red, hit it."),
  g("cold-deck", "COLD DECK", "table", at("cold-case-fm1/cold-deck/play"), "1", "disk", "Solitaire in the COLD CASE city, with a deck drawn dot by dot. Every deal has a case number.", { card: { side: "#b0ac9c", top: "#ece8d8" } }),
  g("the-files", "THE FILES", "table", at("cold-case-fm1/the-files/play"), "1", "disc", "Eight cold cases. Each is one night in six panels, out of order, and you put it back together by ear."),
];
export const COUNT = GAMES.length;
