const fs = require("fs");
const vm = require("vm");

const src =
  fs.readFileSync("js/data/materials.js", "utf8") + "\n" +
  fs.readFileSync("js/data/monsters.js", "utf8") + "\n" +
  `
;(function runTests() {
  const errs = [];
  const matIds = new Set(MATERIALS.map(m => m.id));
  console.log("材料数:", MATERIALS.length, "| 怪兽数:", MONSTERS.length);

  const ids = new Set();
  const recipeKeys = new Set();
  const svgIds = new Map();
  const validRarity = ["common", "rare", "epic", "legend"];

  MONSTERS.forEach(m => {
    if (ids.has(m.id)) errs.push("重复怪兽 id: " + m.id);
    ids.add(m.id);
    if (!validRarity.includes(m.rarity)) errs.push(m.id + " 稀有度非法");
    if (!m.recipe.every(r => matIds.has(r))) errs.push(m.id + " 配方引用了不存在的材料");
    if (m.recipe.length > 3) errs.push(m.id + " 配方超过3种材料");
    const key = [...m.recipe].sort().join("+");
    if (key && recipeKeys.has(key)) errs.push("配方冲突: " + key);
    if (key) recipeKeys.add(key);
    ["atk", "def", "spd", "mag"].forEach(k => {
      if (typeof m.stats[k] !== "number" || m.stats[k] < 0 || m.stats[k] > 100) errs.push(m.id + " 属性非法: " + k);
    });
    const svg = m.svg();
    if (!svg.includes("<svg") || !svg.includes("</svg>")) errs.push(m.id + " SVG 缺失");
    [...svg.matchAll(/id="([^"]+)"/g)].forEach(x => {
      if (svgIds.has(x[1])) errs.push("SVG id 跨怪兽重复: " + x[1] + " (" + svgIds.get(x[1]) + " / " + m.id + ")");
      svgIds.set(x[1], m.id);
    });
  });

  MATERIALS.forEach(m => {
    if (!m.svg.includes("<svg")) errs.push("材料 " + m.id + " SVG 缺失");
    if (!/^#[0-9a-f]{6}$/i.test(m.color)) errs.push("材料 " + m.id + " color 非法");
  });

  console.log("配方表:");
  MONSTERS.filter(m => m.recipe.length).forEach(m =>
    console.log("  [" + RARITY[m.rarity].name + "] " + m.name.padEnd(6) + " = " + m.recipe.join(" + "))
  );

  const cases = [
    [["lava", "tooth"], "lava-rex"],
    [["tooth", "lava"], "lava-rex"],
    [["meteor", "amber", "lightning"], "chaos-progenitor"],
    [["ice", "water", "tooth"], "frost-god-dragon"],
    [["butterfly-wing", "bone"], "butterfly-trike"],
    [["moth-dust", "mushroom"], "glow-shroom-fairy"],
    [["butterfly-wing", "moth-dust", "feather"], "dream-sovereign"],
    [["star-core", "feather", "ice"], "star-holy-dragon"],
    [["dragon-blood", "tooth", "fern"], "blood-moon-wolf"],
    [["moon-shard", "moth-dust", "water"], "moon-dream-tapir"],
    [["chaos-ember", "feather", "lava"], "ember-phoenix"],
    [["tooth", "lava", "ice"], "mud-blob"],
    [["mushroom"], "mud-blob"]
  ];

  const rareMats = MATERIALS.filter(m => m.rare);
  const isRare = id => MATERIALS.some(x => x.id === id && x.rare);
  const gated = MONSTERS.filter(m => m.recipe.some(isRare));
  console.log("稀有材料:", rareMats.map(m => m.name).join(", "));
  console.log("需稀有材料的怪兽:", gated.length, "只:", gated.map(m => m.name).join(", "));
  if (gated.length < 4) { console.error("稀有配方怪兽不足 4 只"); __fail(1); }
  cases.forEach(([pot, exp]) => {
    const got = brewMonster(pot).id;
    if (got !== exp) errs.push("brew(" + pot.join(",") + ") 期望 " + exp + " 实际 " + got);
  });

  if (errs.length) { console.error("发现问题:\\n" + errs.join("\\n")); __fail(errs.length); }
  console.log("全部校验通过");
  __done();
})();
`;

let failures = 0;
const ctx = vm.createContext({
  console,
  __fail(n) { failures = n; },
  __done() {}
});
vm.runInContext(src, ctx, { filename: "bundle.js" });
if (failures) process.exit(1);
