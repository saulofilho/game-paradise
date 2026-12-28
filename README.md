# GAME PARADISE

![A rental shop in pixel art: a yellow sign, a television on the wall and three shelves with twenty game boxes](img/readme/shop.webp)

A 1990s game rental shop, stocked with twenty games I made. The boxes face out on the shelves, and the games run in the browser. (HOUND.EXE is still in production, so its box opens the game's site.) The shop is a sibling of my [bookshelf](https://github.com/saulofilho/my-library), where the papers live.

## What you can do

- **Point at a box.** The game comes up on the television on the wall.
- **Take the box to the counter.** Click it. Drag to turn it, click to see the back.
- **Rent and play.** The game opens in another tab, the slip gets a stamp, and the shelf shows a RENTED card until you return the game. There are no late fees.
- **Fill the membership card.** It has room for twenty stamps, kept in your browser only.
- **Close the shop.** Click the OPEN plaque. Only the sign and the television stay lit.

| | |
| --- | --- |
| ![The OSS box on the counter, next to the television and the slip](img/readme/counter.webp) | ![The back of the BIG GLOVES box, with three screens of the game and the shop's sticker](img/readme/back.webp) |
| ![The shop closed, with only the sign and the television lit](img/readme/night.webp) | ![The membership card with four stamps](img/readme/card.webp) |

<p align="center">
<img src="img/readme/phone.webp" width="260" alt="The shop on a phone, two or three boxes to a shelf"> &nbsp;
<img src="img/readme/phone-counter.webp" width="260" alt="The counter on a phone">
</p>

## The covers

No shop had a single console, so the twenty games come in seven kinds of box, and no two neighbours share one. The names are invented; the shapes will be familiar.

| Kind | What it is | Games |
| --- | --- | --- |
| PIXEL DRIVE | tall 16-bit box, black grid plate | BIG SKATES, MEGAVOLLEY, LEARN TO FLY, BURY ME TWICE |
| SUPER PIXEL | wide 16-bit box, black band | BIG HELMETS, NOBODY JUMPED, MESA DE LATA |
| PIXEL 64 | wide box, red side, toy letters | BIG SNEAKERS, HIGH WATER |
| COMMODOT 64 | cassette | MATCH POINT, PAPER DOG, OSS |
| PIXARI 2600 | flat colour and a framed painting | BIG GLOVES, LONGER DOG, HOUSE MONEY |
| PIXEL DISK | a 3.5-inch disk, no box at all | HOUND.EXE, COLD DECK |
| COMPACT PIXEL | CD-ROM in a jewel case | FOX THREE, TILT, THE FILES |

![Four covers side by side: a cassette, a disk, a wide cartridge box and a CD case](img/readme/kinds.webp)

[LEARN TO FLY](https://github.com/saulofilho/learn-to-fly) already had a box, and PIXEL DRIVE is copied from it. Most of the characters are drawn by the game's own code, in a new pose and much larger. The rest was painted for the cover or taken from a screen of the game.

## How it is made

HTML, CSS and JavaScript, with no framework and no build step to run it. The shop is drawn on a `<canvas>`, pixel by pixel, and the box on the counter turns with CSS 3D. If your system asks for reduced motion, nothing flies and the television shows a still picture.

| File | What it does |
| --- | --- |
| `js/games.js` | the stock: name, section, address and text of each game |
| `js/formats.js` | the seven kinds of box: name, size, thickness and colour |
| `js/shop.js` | the shop: sign, television, shelves, counter and light |
| `js/counter.js` | the counter: the box, the large television and the slip |
| `js/app.js` | renting, the membership card and the television on the wall |
| `js/lettering.js`, `js/pen.js` | the letters and the pixel drawing |
| `img/box/`, `tv/` | front, spine and back of each box; the television clips |

To run it, in this folder:

```sh
python3 -m http.server 9653
```

Then open <http://localhost:9653>.

## Putting a new game on the shelf

1. Add the game to `js/games.js`. The order of the file is the order of the shelves. Give it a kind of box from `js/formats.js` that its neighbours do not have.
2. Put a short clip in `tv/<id>.mp4`: 320 x 240, no sound.
3. Paint the cover in `tools/covers.js`; `tools/boxes.js` prints the box around it. Then run `node tools/covers.mjs <id>`. The games' repositories and `paper-kit` must sit beside this one.
4. Run `node tools/build.mjs`. It updates the list in the page and says if a file is missing.
5. With the server running, run `node tools/check.mjs` (a full visit to the shop) and `node tools/pictures.mjs` (the share image and the pictures above). The word "twenty" in the page and in this file is written by hand.

## Credits

The PRECINCT and MARQUEE fonts come from [COLD CASE](https://github.com/saulofilho/cold-case-fm1), under the SIL Open Font License 1.1 ([fonts/OFL.txt](fonts/OFL.txt)). The title letters began on the LEARN TO FLY box.
