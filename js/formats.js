// The seven kinds of box in the shop. Sizes are in the covers' own pixels: width, height, depth. The names are the shop's own; no real console was labelled.
export const FORMATS = {
  drive: { name: "PIXEL DRIVE", kind: "16-bit cartridge", w: 320, h: 448, d: 46, side: "#22222e", top: "#34344a" },
  super: { name: "SUPER PIXEL", kind: "16-bit cartridge", w: 448, h: 320, d: 54, side: "#1c1c24", top: "#3c3c48" },
  sixty: { name: "PIXEL 64", kind: "cartridge", w: 448, h: 320, d: 54, side: "#8c1420", top: "#c42430" },
  tape: { name: "COMMODOT 64", kind: "cassette", w: 272, h: 432, d: 62, side: "#3c3c50", top: "#5c5c74" },
  disk: { name: "PIXEL DISK", kind: "3.5-inch disk", w: 352, h: 364, d: 14, side: "#20242c", top: "#3c4250" },
  disc: { name: "COMPACT PIXEL", kind: "CD-ROM", w: 396, h: 348, d: 30, side: "#50545c", top: "#8c929c" },
  atari: { name: "PIXARI 2600", kind: "8-bit cartridge", w: 320, h: 400, d: 50, side: "#7c2c14", top: "#b44c20" },
};
