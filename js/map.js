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
      '<path d="M8 30 C8 18 20 12 32 12 C44 12 56 18 56 30 L56 32 L8 32 Z" fill="#a47148" stroke="#5b3a1e" stroke-width="3"/>' +
      '<rect x="8" y="30" width="48" height="4" fill="#5b3a1e"/>' +
      '<rect x="27" y="24" width="10" height="16" rx="2" fill="#ffd43b" stroke="#b8860b" stroke-width="2"/>' +
      '<circle cx="32" cy="32" r="2" fill="#5b3a1e"/>' +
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
        chestSvg() + '<span class="chest-glow"></span></div>';
    });
    layer.innerHTML = html;
  }

  function pctFromEvent(e) {
    const r = area().getBoundingClientRect();
    return {
      x: Math.min(94, Math.max(6, (e.clientX - r.left) / r.width * 100)),
      y: Math.min(92, Math.max(20, (e.clientY - r.top) / r.height * 100))
    };
  }

  function inArea(x, y) {
    const r = area().getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  }

  function inTray(x, y) {
    const r = $("#map-tray").getBoundingClientRect();
    return x >= r.left - 10 && x <= r.right + 10 && y >= r.top - 10 && y <= r.bottom + 10;
  }

  function makeGhost(html, w) {
    const g = document.createElement("div");
    g.className = "drag-ghost";
    g.style.width = w + "px";
    g.style.height = w + "px";
    g.innerHTML = html;
    document.body.appendChild(g);
    document.body.classList.add("dragging");
    return g;
  }

  function moveGhost(g, e) {
    g.style.left = e.clientX + "px";
    g.style.top = e.clientY + "px";
  }

  function killGhost(g) {
    if (g) g.remove();
    document.body.classList.remove("dragging");
    area().classList.remove("droppable");
  }

  function bindTray() {
    $("#map-tray").addEventListener("pointerdown", e => {
      const item = e.target.closest(".tray-item");
      if (!item || !item.dataset.id || +item.dataset.avail <= 0) return;
      const m = MONSTER_MAP[item.dataset.id];
      let ghost = null, moved = false, pid = null;
      const sx = e.clientX, sy = e.clientY;
      pid = e.pointerId;
      try { item.setPointerCapture(pid); } catch (err) { /* ignore */ }

      const onMove = ev => {
        if (ev.pointerId !== pid) return;
        if (!moved) {
          if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
          moved = true;
          ghost = makeGhost(m.svg(), 70);
        }
        moveGhost(ghost, ev);
        area().classList.toggle("droppable", inArea(ev.clientX, ev.clientY));
      };
      const onUp = ev => {
        if (ev.pointerId !== pid) return;
        item.removeEventListener("pointermove", onMove);
        item.removeEventListener("pointerup", onUp);
        item.removeEventListener("pointercancel", onUp);
        killGhost(ghost);
        if (moved && ev.type !== "pointercancel" && inArea(ev.clientX, ev.clientY)) {
          const p = pctFromEvent(ev);
          st().placed.push({ id: m.id, x: +p.x.toFixed(1), y: +p.y.toFixed(1) });
          api().save();
          renderEntities();
          renderTray();
          Sfx.place();
          api().toast(m.name + " 在史前大陆安家了！");
        }
      };
      item.addEventListener("pointermove", onMove);
      item.addEventListener("pointerup", onUp);
      item.addEventListener("pointercancel", onUp);
    });
  }

  function bindEntities() {
    const layer = $("#map-entities");

    layer.addEventListener("pointerdown", e => {
      const chestEl = e.target.closest(".chest");
      if (chestEl) {
        openChest(chestEl);
        return;
      }
      const monEl = e.target.closest(".map-mon");
      if (!monEl) return;
      const idx = +monEl.dataset.i;
      const p = st().placed[idx];
      const m = MONSTER_MAP[p.id];
      let ghost = null, moved = false;
      const sx = e.clientX, sy = e.clientY;
      const pid = e.pointerId;
      try { monEl.setPointerCapture(pid); } catch (err) { /* ignore */ }

      const onMove = ev => {
        if (ev.pointerId !== pid) return;
        if (!moved) {
          if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
          moved = true;
          monEl.classList.add("dragging-src");
          ghost = makeGhost(m.svg(), 70);
        }
        moveGhost(ghost, ev);
        area().classList.toggle("droppable", inArea(ev.clientX, ev.clientY) && !inTray(ev.clientX, ev.clientY));
      };
      const onUp = ev => {
        if (ev.pointerId !== pid) return;
        monEl.removeEventListener("pointermove", onMove);
        monEl.removeEventListener("pointerup", onUp);
        monEl.removeEventListener("pointercancel", onUp);
        monEl.classList.remove("dragging-src");
        killGhost(ghost);
        if (!moved || ev.type === "pointercancel") return;
        if (inTray(ev.clientX, ev.clientY)) {
          st().placed.splice(idx, 1);
          api().save();
          renderEntities();
          renderTray();
          Sfx.remove();
          api().toast(m.name + " 回到巨兽栏。");
        } else if (inArea(ev.clientX, ev.clientY)) {
          const np = pctFromEvent(ev);
          p.x = +np.x.toFixed(1);
          p.y = +np.y.toFixed(1);
          api().save();
          renderEntities();
          Sfx.place();
        }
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
      x: 10 + Math.random() * 80,
      y: 38 + Math.random() * 46
    });
    renderEntities();
  }

  function scheduleSpawn() {
    clearTimeout(spawnTimer);
    spawnTimer = setTimeout(() => {
      if (!isOpen) return;
      spawnChest();
      scheduleSpawn();
    }, 10000);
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
    el.classList.add("opening");
    Sfx.chest();
    clearTimeout(chestTimer);
    chestTimer = setTimeout(() => {
      chests = chests.filter(c => c.id !== cid);
      const gains = chestRewards();
      api().addMaterials(gains);
      const text = Object.keys(gains).map(id => MATERIAL_MAP[id].name + " ×" + gains[id]).join("、");
      api().toast("🎁 宝箱开出：" + text);
      if (isOpen) renderEntities();
    }, 480);
  }

  function open() {
    isOpen = true;
    chests = [];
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
    document.querySelectorAll(".drag-ghost").forEach(g => g.remove());
    document.body.classList.remove("dragging");
    area().classList.remove("droppable");
    api().save();
  }

  function init() {
    bindTray();
    bindEntities();
  }

  return { open, close, init };
})();
