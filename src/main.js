import "./style.css";
import { dialogueData, welcome } from "./resume";
import { k } from "./kaboomCtx";
import { displayDialogue, fadeHelpLater, initUi, isUiOpen, setCamScale } from "./utils";

const scaleFactor = 4;

// Short in-world labels for each interactive object (keys match map.json).
const labels = {
  pc: "PC",
  resume: "Resume",
  projects: "Projects",
  library: "Books",
  "cs-degree": "Degrees",
  "sofa-table": "Sofa",
  tv: "TV",
  bed: "Bed",
  exit: "Exit",
};

initUi();
fadeHelpLater();

k.loadSprite("spritesheet", "./spritesheet.png", {
  sliceX: 39,
  sliceY: 31,
  anims: {
    "idle-down": 936,
    "walk-down": { from: 936, to: 939, loop: true, speed: 8 },
    "idle-side": 975,
    "walk-side": { from: 975, to: 978, loop: true, speed: 8 },
    "idle-up": 1014,
    "walk-up": { from: 1014, to: 1017, loop: true, speed: 8 },
  },
});
k.loadSprite("map", "./map.png");
k.loadFont("monogram", "./monogram.ttf");

k.setBackground(k.Color.fromHex("#311047"));

k.scene("main", async () => {
  const mapData = await (await fetch("./map.json")).json();

  const map = k.add([k.sprite("map"), k.pos(0), k.scale(scaleFactor)]);

  const player = k.make([
    k.sprite("spritesheet", { anim: "idle-down" }),
    k.area({ shape: new k.Rect(k.vec2(0, 3), 10, 10) }),
    k.body(),
    k.anchor("center"),
    k.pos(),
    k.scale(scaleFactor),
    { speed: 250, direction: "down" },
    "player",
  ]);

  // Prevents a dialogue from instantly re-opening if the player is still pushing into the object.
  let lastClosed = { name: null, time: 0 };
  const markers = [];

  function openDialogue(name) {
    if (isUiOpen()) return;
    if (lastClosed.name === name && k.time() - lastClosed.time < 0.8) return;
    stopAnims();
    displayDialogue(dialogueData[name], () => {
      lastClosed = { name, time: k.time() };
    });
  }

  for (const layer of mapData.layers) {
    if (layer.name === "boundaries") {
      for (const boundary of layer.objects) {
        map.add([
          k.area({ shape: new k.Rect(k.vec2(0), boundary.width, boundary.height) }),
          k.body({ isStatic: true }),
          k.pos(boundary.x, boundary.y),
          boundary.name,
        ]);

        if (boundary.name && dialogueData[boundary.name]) {
          player.onCollide(boundary.name, () => openDialogue(boundary.name));

          // Bobbing "!" marker always visible, name label shows when the player is nearby.
          const center = k.vec2(
            (boundary.x + boundary.width / 2) * scaleFactor,
            boundary.y * scaleFactor
          );
          const marker = k.add([
            k.text("!", { font: "monogram", size: 40 }),
            k.color(245, 185, 66),
            k.anchor("bot"),
            k.pos(center.x, center.y - 4),
            k.z(10),
          ]);
          const label = k.add([
            k.text(labels[boundary.name] || boundary.name, { font: "monogram", size: 30 }),
            k.color(255, 255, 255),
            k.anchor("bot"),
            k.pos(center.x, center.y - 40),
            k.opacity(0),
            k.z(11),
          ]);
          markers.push({ marker, label, center, phase: markers.length * 0.7 });
        }
      }
      continue;
    }

    if (layer.name === "spawnpoints") {
      for (const entity of layer.objects) {
        if (entity.name === "player") {
          player.pos = k.vec2(
            (map.pos.x + entity.x) * scaleFactor,
            (map.pos.y + entity.y) * scaleFactor
          );
          k.add(player);
        }
      }
    }
  }

  setCamScale(k);
  k.onResize(() => setCamScale(k));

  // ---------- Animation helpers ----------
  function face(dir) {
    player.direction = dir;
    if (dir === "left" || dir === "right") {
      player.flipX = dir === "left";
      if (player.curAnim() !== "walk-side") player.play("walk-side");
    } else if (player.curAnim() !== `walk-${dir}`) {
      player.play(`walk-${dir}`);
    }
  }

  function stopAnims() {
    const dir = player.direction;
    player.play(dir === "up" ? "idle-up" : dir === "down" ? "idle-down" : "idle-side");
  }

  // ---------- Keyboard: arrows + WASD, diagonals allowed ----------
  const held = (...keys) => keys.some((key) => k.isKeyDown(key));
  let wasMovingByKey = false;

  k.onUpdate(() => {
    k.camPos(player.worldPos().x, player.worldPos().y - 100);

    // Markers bob; labels fade in when close.
    for (const m of markers) {
      m.marker.pos.y = m.center.y - 4 + Math.sin(k.time() * 3 + m.phase) * 4;
      const near = player.pos.dist(m.center) < 140;
      m.label.opacity += ((near ? 1 : 0) - m.label.opacity) * 0.2;
      m.marker.opacity = near ? 0.35 : 1;
    }

    if (isUiOpen()) {
      if (wasMovingByKey) stopAnims();
      wasMovingByKey = false;
      return;
    }

    const dir = k.vec2(
      (held("right", "d") ? 1 : 0) - (held("left", "a") ? 1 : 0),
      (held("down", "s") ? 1 : 0) - (held("up", "w") ? 1 : 0)
    );

    if (dir.x === 0 && dir.y === 0) {
      if (wasMovingByKey) stopAnims();
      wasMovingByKey = false;
      return;
    }

    wasMovingByKey = true;
    // Horizontal movement wins the animation on diagonals (looks better with side sprites).
    if (dir.x !== 0) face(dir.x > 0 ? "right" : "left");
    else face(dir.y > 0 ? "down" : "up");
    player.move(dir.unit().scale(player.speed));
  });

  // ---------- Mouse / touch: hold to walk toward the pointer ----------
  k.onMouseDown((mouseBtn) => {
    if (mouseBtn !== "left" || isUiOpen()) return;

    const worldMousePos = k.toWorld(k.mousePos());
    if (player.pos.dist(worldMousePos) < 6) return;
    player.moveTo(worldMousePos, player.speed);

    const angle = player.pos.angle(worldMousePos);
    if (angle > 50 && angle < 125) face("up");
    else if (angle < -50 && angle > -125) face("down");
    else if (Math.abs(angle) > 125) face("right");
    else face("left");
  });

  k.onMouseRelease(stopAnims);

  if (!sessionStorage.getItem("welcomed")) {
    sessionStorage.setItem("welcomed", "1");
    k.wait(0.4, () => displayDialogue(welcome, () => {}));
  }
});

k.go("main");
