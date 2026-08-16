const MapScene = (() => {
  let isOpen = false;
  let spawnTimer = null;
  let chestTimer = null;
  let chestUid = 1;
  let chests = [];

  const COMMON_MATS = MATERIALS.filter(m => !m.rare);
  const RARE_MATS = MATERIALS.filter(m => m.rare);

  const $ = s => document.querySelector(s);
  const area = () => $("#map-area");
  const world = () => $("#map-world");

  function fitWorld() {
    const r = area().getBoundingClientRect();
    const w = Math.max(r.width * 1.8, r.height * 2.2);
    world().style.width = Math.round(w) + "px";
    world().style.height = Math.round(r.height) + "px";
  }

  function st() {
    return window.__magicPotState;
  }

  function api() {
    return window.__magicPotApi;
  }

  function chestSvg() {
    return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="chest-w" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#b08957"/><stop offset="1" stop-color="#7f5539"/>' +
      '</linearGradient></defs>' +
      '<rect x="8" y="26" width="48" height="26" rx="4" fill="url(#chest-w)" stroke="#5b3a1e" stroke-width="3"/>' +
      '<rect x="27" y="24" width="10" height="16" rx="2" fill="#ffd43b" stroke="#b8860b" stroke-width="2"/>' +
      '<circle cx="32" cy="32" r="2" fill="#5b3a1e"/>' +
      '<g class="chest-lid">' +
        '<path d="M8 30 C8 18 20 12 32 12 C44 12 56 18 56 30 L56 32 L8 32 Z" fill="#a47148" stroke="#5b3a1e" stroke-width="3"/>' +
        '<rect x="8" y="30" width="48" height="4" fill="#5b3a1e"/>' +
        '<rect x="14" y="17" width="36" height="3" rx="1.5" fill="#c49a6c" opacity="0.7"/>' +
      '</g>' +
      '</svg>';
  }

  function placedCount(id) {
    return st().placed.filter(p => p.id === id).length;
  }

  function renderTray() {
    const tray = $("#map-tray");
    const owned = MONSTERS.filter(m => st().found[m.id]);
    if (!owned.length) {
      tray.innerHTML = '<div class="tray-item empty-slot">还没有炼成巨兽，先去搅拌一锅吧！</div>';
      return;
    }
    tray.innerHTML = owned.map(m => {
      const avail = (st().found[m.id] || 0) - placedCount(m.id);
      return '<div class="tray-item" data-id="' + m.id + '" data-avail="' + avail + '">' +
        '<div class="t-art">' + m.svg() + '</div>' +
        '<span class="t-name">' + m.name + '</span>' +
        '<span class="t-count">× ' + avail + '</span>' +
        "</div>";
    }).join("");
  }

  function renderEntities() {
    const layer = $("#map-entities");
    let html = "";
    st().placed.forEach((p, i) => {
      const m = MONSTER_MAP[p.id];
      if (!m) return;
      html += '<div class="map-mon" data-i="' + i + '" style="left:' + p.x + "%;top:" + p.y + '%">' + m.svg() + "</div>";
    });
    chests.forEach(c => {
      html += '<div class="chest" data-cid="' + c.id + '" style="left:' + c.x + "%;top:" + c.y + '%">' +
        chestSvg() + '<span class="chest-burst"></span><span class="chest-glow"></span></div>';
    });
    layer.innerHTML = html;
  }

  function spawnLoot(chest, gains) {
    const layer = document.getElementById("map-loot");
    if (!layer || !chest) return;
    const ids = Object.keys(gains);
    ids.forEach((id, i) => {
      const d = document.createElement("div");
      d.className = "loot-fly";
      const dx = ids.length === 1 ? 0 : Math.round(-64 + 128 * i / (ids.length - 1));
      d.style.left = chest.x + "%";
      d.style.top = chest.y + "%";
      d.style.setProperty("--dx", dx + "px");
      d.style.setProperty("--fy", Math.round(46 + Math.random() * 22) + "px");
      d.style.animationDelay = (i * 0.09).toFixed(2) + "s";
      d.innerHTML = matIcon(id) + '<span class="loot-label">×' + gains[id] + "</span>";
      layer.appendChild(d);
      setTimeout(() => d.remove(), 1800);
    });
  }

  function bindTray() {
    $("#map-tray").addEventListener("click", e => {
      const item = e.target.closest(".tray-item");
      if (!item || !item.dataset.id || +item.dataset.avail <= 0) return;
      const m = MONSTER_MAP[item.dataset.id];
      st().placed.push({
        id: m.id,
        x: +(8 + Math.random() * 84).toFixed(1),
        y: +(38 + Math.random() * 48).toFixed(1)
      });
      api().save();
      renderEntities();
      renderTray();
      Sfx.place();
      api().toast(m.name + " 在史前大陆安家了！");
    });
  }

  function clampCam(x) {
    const r = area().getBoundingClientRect();
    const w = world().offsetWidth;
    const cx = r.width >= w ? (r.width - w) / 2 : Math.max(r.width - w, Math.min(0, x));
    return { x: cx, y: 0 };
  }

  function applyCam(x) {
    const c = clampCam(x);
    st().camera = { x: c.x, y: 0 };
    world().style.transform = "translate(" + c.x.toFixed(1) + "px,0)";
  }

  function bindPan() {
    const el = area();
    let pid = null, sx = 0, cx0 = 0, moved = false;
    el.addEventListener("pointerdown", e => {
      if (e.target.closest(".chest") || e.target.closest(".map-mon")) return;
      pid = e.pointerId;
      sx = e.clientX;
      cx0 = st().camera.x;
      moved = false;
      try { el.setPointerCapture(pid); } catch (err) { /* ignore */ }
      el.classList.add("panning");
    });
    el.addEventListener("pointermove", e => {
      if (pid !== e.pointerId) return;
      const dx = e.clientX - sx;
      if (!moved) {
        if (Math.abs(dx) < 6) return;
        moved = true;
      }
      applyCam(cx0 + dx);
    });
    const end = e => {
      if (pid !== e.pointerId) return;
      pid = null;
      el.classList.remove("panning");
      if (moved) api().save();
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }

  function bindEntities() {
    const layer = $("#map-entities");

    layer.addEventListener("click", e => {
      const chestEl = e.target.closest(".chest");
      if (chestEl) openChest(chestEl);
    });

    layer.addEventListener("pointerdown", e => {
      const monEl = e.target.closest(".map-mon");
      if (!monEl) return;
      const idx = +monEl.dataset.i;
      const p = st().placed[idx];
      const m = MONSTER_MAP[p.id];
      let moved = false;
      const sx = e.clientX, sy = e.clientY;
      const pid = e.pointerId;
      try { monEl.setPointerCapture(pid); } catch (err) { /* ignore */ }

      const pct = (x, y) => {
        const r = world().getBoundingClientRect();
        return {
          x: Math.min(95, Math.max(5, (x - r.left) / r.width * 100)),
          y: Math.min(90, Math.max(35, (y - r.top) / r.height * 100))
        };
      };
      const inTrayRect = (x, y) => {
        const r = $("#map-tray").getBoundingClientRect();
        return x >= r.left - 10 && x <= r.right + 10 && y >= r.top - 10 && y <= r.bottom + 10;
      };
      const takeBack = () => {
        st().placed.splice(idx, 1);
        api().save();
        renderEntities();
        renderTray();
        Sfx.remove();
        api().toast(m.name + " 回到巨兽栏。");
      };

      const onMove = ev => {
        if (ev.pointerId !== pid) return;
        if (!moved) {
          if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
          moved = true;
          monEl.classList.add("dragging");
        }
        const np = pct(ev.clientX, ev.clientY);
        monEl.style.left = np.x + "%";
        monEl.style.top = np.y + "%";
        p.x = +np.x.toFixed(1);
        p.y = +np.y.toFixed(1);
      };
      const onUp = ev => {
        if (ev.pointerId !== pid) return;
        monEl.removeEventListener("pointermove", onMove);
        monEl.removeEventListener("pointerup", onUp);
        monEl.removeEventListener("pointercancel", onUp);
        monEl.classList.remove("dragging");
        if (!moved || (ev.type !== "pointercancel" && inTrayRect(ev.clientX, ev.clientY))) {
          takeBack();
          return;
        }
        api().save();
        Sfx.place();
      };
      monEl.addEventListener("pointermove", onMove);
      monEl.addEventListener("pointerup", onUp);
      monEl.addEventListener("pointercancel", onUp);
    });
  }

  function spawnChest() {
    if (chests.length >= st().chestCap) return;
    chests.push({
      id: chestUid++,
      x: 5 + Math.random() * 90,
      y: 30 + Math.random() * 58
    });
    renderEntities();
  }

  function scheduleSpawn() {
    clearTimeout(spawnTimer);
    spawnTimer = setTimeout(() => {
      if (!isOpen) return;
      spawnChest();
      scheduleSpawn();
    }, 10000 + Math.random() * 20000);
  }

  function chestRewards() {
    const rolls = 2 + Math.floor(Math.random() * 3);
    const gains = {};
    for (let i = 0; i < rolls; i++) {
      const rare = Math.random() < 0.16;
      const pool = rare ? RARE_MATS : COMMON_MATS;
      const m = pool[Math.floor(Math.random() * pool.length)];
      gains[m.id] = (gains[m.id] || 0) + (rare ? 1 : 1 + Math.floor(Math.random() * 2));
    }
    return gains;
  }

  function openChest(el) {
    const cid = +el.dataset.cid;
    const chest = chests.find(c => c.id === cid);
    el.classList.add("shake");
    Sfx.chest();
    clearTimeout(chestTimer);
    chestTimer = setTimeout(() => {
      el.classList.remove("shake");
      el.classList.add("opening");
      const gains = chestRewards();
      api().addMaterials(gains);
      spawnLoot(chest, gains);
      Sfx.pop();
      const text = Object.keys(gains).map(id => MATERIAL_MAP[id].name + " ×" + gains[id]).join("、");
      api().toast("🎁 宝箱开出：" + text);
      chestTimer = setTimeout(() => {
        chests = chests.filter(c => c.id !== cid);
        if (isOpen) renderEntities();
      }, 1300);
    }, 320);
  }

  function open() {
    isOpen = true;
    chests = [];
    fitWorld();
    const cam = st().camera;
    applyCam(cam && typeof cam.x === "number" ? cam.x : 0);
    renderTray();
    renderEntities();
    spawnChest();
    scheduleSpawn();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    clearTimeout(spawnTimer);
    clearTimeout(chestTimer);
    chests = [];
    $("#map-entities").innerHTML = "";
    api().save();
  }

  function init() {
    bindTray();
    bindEntities();
    bindPan();
    window.addEventListener("resize", () => {
      if (!isOpen) return;
      fitWorld();
      applyCam(st().camera.x);
    });
  }

  return { open, close, init };
})();
