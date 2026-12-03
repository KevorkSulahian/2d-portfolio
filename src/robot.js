// A small pixel-art robot arm for the Physical AI corner, drawn in the map's palette.
// Each character is one pixel; "." is transparent.
const PALETTE = {
  o: "#2b1638", // outline
  y: "#e09a3a", // body
  Y: "#f5c96a", // body highlight
  p: "#6f6ad1", // joints
  P: "#a29df0", // joint highlight
  g: "#c9bfd6", // base plate
  r: "#ff5a6a", // status light
};

const PIXELS = [
  "................",
  "....oooo........",
  "...oPPppo.......",
  "...opppPoooooo..",
  "...oppoYYYYYYyo.",
  "....oooyyyyyyyo.",
  "....oYo.oooooppo",
  "....oyo.....opo.",
  "....oyo....oo.oo",
  "....oyo....o...o",
  "...ooyoo........",
  "..oPPppPo.......",
  "..opprppo.......",
  "..oppppPo.......",
  "...oyyyo........",
  "...oyYyo........",
  "...oyyyo........",
  ".oooooooooo.....",
  ".oggggggggo.....",
  ".oYyyyyyyyo.....",
  ".oooooooooo.....",
];

export const ROBOT_WIDTH = 16;
export const ROBOT_HEIGHT = PIXELS.length;

export function robotDataUrl() {
  const canvas = document.createElement("canvas");
  canvas.width = ROBOT_WIDTH;
  canvas.height = ROBOT_HEIGHT;
  const ctx = canvas.getContext("2d");
  PIXELS.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (!PALETTE[ch]) return;
      ctx.fillStyle = PALETTE[ch];
      ctx.fillRect(x, y, 1, 1);
    })
  );
  return canvas.toDataURL();
}
