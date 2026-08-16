(function () {
  const MAX_POT = 3;
  const SAVE_KEY = "magic-pot-save-v1";
  const STAT_LABELS = { atk: "攻击", def: "防御", spd: "速度", mag: "魔力" };
  const STIR_NEED = Math.PI * 5;

  const state = {
    pot: [],
    busy: false,
    found: {},
    last: null,
    muted: false,
    inventory: {},
    placed: [],
    chestCap: 3
  };

  function defaultInventory() {
    const inv = {};
    MATERIALS.forEach(m => { inv[m.id] = m.rare ? 0 : 10; });
    return inv;
  }

  const $ = s => document.querySelector(s);
  const potWrap = $("#pot-wrap");
  const flash = $("#flash");
  const slotsEl = $("#slots");
  const wandEl = $("#magic-wand");
  const hintEl = $("#stir-hint");
  const toastEl = $("#toast");
  let toastTimer = null;

  const stir = { pid: null, lastAngle: 0, acc: 0, tickAt: 0, progress: 0, full: false };

  function load() {
    state.inventory = defaultInventory();
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        state.found = d.found || {};
        state.last = d.last || null;
        state.muted = !!d.muted;
        state.placed = Array.isArray(d.placed) ? d.placed : [];
        state.chestCap = d.chestCap || 3;
        if (d.inventory) {
          MATERIALS.forEach(m => {
            if (typeof d.inventory[m.id] === "number") state.inventory[m.id] = d.inventory[m.id];
          });
        }
      }
    } catch (e) { /* 存档损坏时忽略 */ }
  }

  function save() {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      found: state.found,
      last: state.last,
      muted: state.muted,
      inventory: state.inventory,
      placed: state.placed,
      chestCap: state.chestCap
    }));
  }

  function foundCount() {
    return Object.keys(state.found).filter(id => MONSTER_MAP[id]).length;
  }

  function updateBadge() {
    $("#codex-badge").textContent = foundCount() + "/" + MONSTERS.length;
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1800);
  }

  function mixColors() {
    if (!state.pot.length) return null;
    let r = 0, g = 0, b = 0;
    state.pot.forEach(id => {
      const hex = MATERIAL_MAP[id].color;
      r += parseInt(hex.slice(1, 3), 16);
      g += parseInt(hex.slice(3, 5), 16);
      b += parseInt(hex.slice(5, 7), 16);
    });
    const n = state.pot.length;
    const to2 = v => Math.round(v / n).toString(16).padStart(2, "0");
    return "#" + to2(r) + to2(g) + to2(b);
  }

  function canStir() {
    return !state.busy && state.pot.length >= 2;
  }

  function setHint() {
    let text, ready = false;
    if (state.busy) {
      text = "⏳ 炼金中……";
    } else if (!state.pot.length) {
      text = "把材料拖进锅里吧";
    } else if (state.pot.length === 1) {
      text = "至少再放 1 种材料……";
    } else if (stir.full) {
      text = "✨ 搅拌够了，松手见证奇迹！";
      ready = true;
    } else {
      text = "🌀 按住锅口画圈搅拌！" + (stir.progress > 0 ? " " + Math.round(stir.progress * 100) + "%" : "");
      ready = true;
    }
    hintEl.textContent = text;
    hintEl.classList.toggle("ready", ready);
    potWrap.classList.toggle("can-stir", ready);
  }

  function updateStirFx() {
    wandEl.style.setProperty("--wand-glow", Math.max(0.25, stir.progress).toFixed(2));
    potWrap.classList.toggle("stir-progress", stir.progress > 0.02);
    potWrap.classList.toggle("stir-warm", stir.progress > 0.3);
    potWrap.classList.toggle("stir-hot", stir.progress > 0.7);
    setHint();
  }

  function resetStir() {
    stir.acc = 0;
    stir.tickAt = 0;
    stir.progress = 0;
    stir.full = false;
    stir.pid = null;
    potWrap.classList.remove("stir-full");
    updateStirFx();
  }

  function makeWand() {
    wandEl.innerHTML =
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">' +
        '<defs><linearGradient id="wand-stick" x1="0" y1="1" x2="1" y2="0">' +
          '<stop offset="0" stop-color="#8a5a2b"/><stop offset="0.5" stop-color="#d9a86a"/><stop offset="1" stop-color="#8a5a2b"/>' +
        '</linearGradient></defs>' +
        '<line x1="32" y1="90" x2="86" y2="36" stroke="#5b3a1e" stroke-width="12" stroke-linecap="round"/>' +
        '<line x1="32" y1="90" x2="86" y2="36" stroke="url(#wand-stick)" stroke-width="8" stroke-linecap="round"/>' +
        '<rect x="24" y="72" width="18" height="11" rx="5" fill="#7048e8" stroke="#3b2f78" stroke-width="2.5" transform="rotate(-45 33 77)"/>' +
        star4(86, 34, 22, "#ffd43b") +
        star4(86, 34, 12, "#fff7e0") +
        '<g class="w-spark">' + star4(64, 58, 6, "#fff", 0.9) + '</g>' +
        '<g class="w-spark w-spark2">' + star4(98, 20, 5, "#ffd43b", 0.9) + '</g>' +
        '<g class="w-spark w-spark3">' + star4(74, 16, 4, "#fff", 0.9) + '</g>' +
      '</svg>';
  }

  function overPot(x, y) {
    const r = potWrap.getBoundingClientRect();
    return x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12;
  }

  function bindMatCard(card, mat) {
    let ghost = null;
    let moved = false;
    let startX = 0, startY = 0;
    let pid = null;

    card.addEventListener("pointerdown", e => {
      if (state.busy || pid !== null) return;
      if ((state.inventory[mat.id] || 0) <= 0) {
        toast("「" + mat.name + "」用完了！去史前大陆开宝箱补充吧");
        return;
      }
      pid = e.pointerId;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      try { card.setPointerCapture(pid); } catch (err) { /* ignore */ }
    });

    card.addEventListener("pointermove", e => {
      if (pid !== e.pointerId) return;
      if (!moved) {
        if (Math.hypot(e.clientX - startX, e.clientY - startY) < 8) return;
        moved = true;
        ghost = document.createElement("div");
        ghost.className = "drag-ghost";
        ghost.innerHTML = mat.svg;
        document.body.appendChild(ghost);
        document.body.classList.add("dragging");
      }
      ghost.style.left = e.clientX + "px";
      ghost.style.top = e.clientY + "px";
      potWrap.classList.toggle("droppable", overPot(e.clientX, e.clientY));
    });

    const end = e => {
      if (pid !== e.pointerId) return;
      const cancelled = e.type === "pointercancel";
      if (!moved) {
        if (!cancelled) addMaterial(mat.id);
      } else {
        if (!cancelled && e.clientX != null && overPot(e.clientX, e.clientY)) addMaterial(mat.id);
        potWrap.classList.remove("droppable");
        document.body.classList.remove("dragging");
        if (ghost) ghost.remove();
        ghost = null;
      }
      pid = null;
    };
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);
  }

  function buildMaterialGrid() {
    const grid = $("#mat-grid");
    grid.innerHTML = "";
    MATERIALS.forEach(m => {
      const card = document.createElement("div");
      card.className = "mat-card" + (m.rare ? " rare-card" : "");
      card.dataset.id = m.id;
      card.title = m.name + "：" + m.desc;
      card.innerHTML = m.svg +
        '<span class="mat-count">×' + (state.inventory[m.id] || 0) + "</span>" +
        '<span class="mat-name">' + m.name + "</span>" +
        (m.rare ? '<span class="rare-tag">稀有</span>' : "");
      bindMatCard(card, m);
      grid.appendChild(card);
    });
    updateMatCounts();
  }

  function updateMatCounts() {
    document.querySelectorAll(".mat-card").forEach(c => {
      const n = state.inventory[c.dataset.id] || 0;
      c.querySelector(".mat-count").textContent = "×" + n;
      c.classList.toggle("off", n <= 0);
    });
  }

  function addMaterial(id) {
    if (state.busy) return;
    if (state.pot.length >= MAX_POT) {
      slotsEl.classList.remove("shake");
      void slotsEl.offsetWidth;
      slotsEl.classList.add("shake");
      toast("锅里最多放 " + MAX_POT + " 种材料！");
      return;
    }
    state.pot.push(id);
    state.inventory[id]--;
    updateMatCounts();
    resetStir();
    Sfx.pop();
    setTimeout(() => Sfx.splash(), 90);
    renderSlots();
    potWrap.classList.add("bubbling");
    setTimeout(() => potWrap.classList.remove("bubbling"), 600);
  }

  function removeMaterial(idx) {
    if (state.busy) return;
    const id = state.pot.splice(idx, 1)[0];
    if (id) {
      state.inventory[id]++;
      updateMatCounts();
    }
    resetStir();
    Sfx.remove();
    renderSlots();
  }

  function clearPot() {
    if (state.busy || !state.pot.length) return;
    state.pot.forEach(id => {
      state.inventory[id]++;
    });
    state.pot = [];
    updateMatCounts();
    resetStir();
    Sfx.remove();
    renderSlots();
  }

  function renderSlots() {
    const slots = slotsEl.querySelectorAll(".slot");
    slots.forEach((slot, i) => {
      const id = state.pot[i];
      if (id) {
        slot.classList.add("filled");
        slot.innerHTML = '<span class="mat-icon">' + matIcon(id) + '</span><button class="slot-remove" title="取出">✕</button>';
        slot.querySelector(".slot-remove").addEventListener("click", e => {
          e.stopPropagation();
          removeMaterial(i);
        });
      } else {
        slot.classList.remove("filled");
        slot.innerHTML = "";
      }
    });
    document.querySelectorAll(".mat-card").forEach(c => {
      c.classList.toggle("in-pot", state.pot.includes(c.dataset.id));
    });
    const color = mixColors();
    if (color) potWrap.style.setProperty("--liquid", color);
    else potWrap.style.removeProperty("--liquid");
    setHint();
  }

  function potCenter() {
    const r = potWrap.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height * 0.43 };
  }

  function wandPose(dx, dy) {
    return "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px) rotate(135deg)";
  }

  function wandClamp(dx, dy) {
    const s = potWrap.getBoundingClientRect().width / 360;
    const rx = 94 * s;
    const top = -52 * s;
    const bottom = -10 * s;
    return {
      dx: Math.max(-rx, Math.min(rx, dx)),
      dy: Math.max(top, Math.min(bottom, dy))
    };
  }

  function bindStir() {
    potWrap.addEventListener("pointerdown", e => {
      if (!canStir() || stir.pid !== null) return;
      stir.pid = e.pointerId;
      try { potWrap.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      const c = potCenter();
      const dx = e.clientX - c.x;
      const dy = e.clientY - c.y;
      stir.lastAngle = Math.atan2(dy, dx);
      const p = wandClamp(dx, dy);
      wandEl.classList.add("manual");
      wandEl.style.transform = wandPose(p.dx, p.dy);
      potWrap.classList.add("hand-stirring");
    });

    potWrap.addEventListener("pointermove", e => {
      if (stir.pid !== e.pointerId || state.busy) return;
      const c = potCenter();
      const dx = e.clientX - c.x;
      const dy = e.clientY - c.y;
      if (Math.hypot(dx, dy) < 22) return;
      const a = Math.atan2(dy, dx);
      const p = wandClamp(dx, dy);
      wandEl.style.transform = wandPose(p.dx, p.dy);
      let d = a - stir.lastAngle;
      if (d > Math.PI) d -= 2 * Math.PI;
      else if (d < -Math.PI) d += 2 * Math.PI;
      stir.lastAngle = a;
      stir.acc += Math.abs(d);
      if (stir.acc - stir.tickAt > Math.PI / 2) {
        stir.tickAt = stir.acc;
        Sfx.swish();
      }
      stir.progress = Math.min(1, stir.acc / STIR_NEED);
      if (stir.progress >= 1 && !stir.full) {
        stir.full = true;
        potWrap.classList.add("stir-full");
        Sfx.readyUp();
      }
      updateStirFx();
    });

    const stirEnd = e => {
      if (stir.pid !== e.pointerId) return;
      stir.pid = null;
      potWrap.classList.remove("hand-stirring");
      if (stir.full) {
        finishStir();
        return;
      }
      wandEl.classList.remove("manual");
      wandEl.style.transform = "";
    };
    potWrap.addEventListener("pointerup", stirEnd);
    potWrap.addEventListener("pointercancel", stirEnd);
  }

  function finishStir() {
    if (state.busy) return;
    state.busy = true;
    stir.pid = null;
    wandEl.classList.remove("manual");
    wandEl.style.transform = "";
    potWrap.classList.remove("hand-stirring", "stir-warm", "stir-hot", "stir-full");
    potWrap.classList.add("stirring");
    setHint();
    Sfx.stirDone();
    setTimeout(() => {
      potWrap.classList.remove("stirring");
      flash.classList.remove("go");
      void flash.offsetWidth;
      flash.classList.add("go");
      const monster = brewMonster(state.pot);
      setTimeout(() => reveal(monster), 250);
    }, 800);
  }

  function power(m) {
    return m.stats.atk + m.stats.def + m.stats.spd + m.stats.mag;
  }

  function reveal(monster) {
    const isNew = !state.found[monster.id];
    if (isNew) state.found[monster.id] = 0;
    state.found[monster.id]++;
    state.last = monster.id;
    state.pot = [];
    state.busy = false;
    resetStir();
    save();
    renderSlots();
    updateBadge();
    renderPartner();
    Sfx.reveal(monster.rarity, isNew);

    const r = RARITY[monster.rarity];
    const sparkCount = monster.rarity === "legend" ? 18 : monster.rarity === "epic" ? 12 : 8;
    let sparks = "";
    for (let i = 0; i < sparkCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = 70 + Math.random() * 60;
      const c = [r.color, "#fff", "#ffd43b"][i % 3];
      sparks += '<span class="spark" style="--dx:' + Math.cos(a) * d + 'px;--dy:' + Math.sin(a) * d + 'px;background:' + c + ';animation-delay:' + (Math.random() * 0.25) + 's"></span>';
    }
    const recipeIcons = monster.recipe.length
      ? monster.recipe.map(id => '<span class="mat-icon">' + matIcon(id) + '</span>').join('<span class="plus">＋</span>')
      : '<span style="color:#8d7fae">（神秘混沌产物）</span>';

    $("#reveal-card").innerHTML =
      (isNew ? '<div class="new-banner">✨ 新发现！</div>' : "") +
      '<div class="rv-art">' + sparks + monster.svg() + "</div>" +
      '<div class="rv-rarity" style="--rc:' + r.color + '">' + r.name + "</div>" +
      '<h2 class="rv-name">' + monster.name + "</h2>" +
      '<div class="rv-power">⚔️ 战斗力 ' + power(monster) + "</div>" +
      '<div class="rv-stats">' +
        Object.keys(STAT_LABELS).map(k =>
          '<span class="st-label">' + STAT_LABELS[k] + "</span>" +
          '<span class="st-bar"><span class="st-fill" data-w="' + monster.stats[k] + '"></span></span>' +
          '<span class="st-val">' + monster.stats[k] + "</span>"
        ).join("") +
      "</div>" +
      '<div class="rv-recipe">配方：' + recipeIcons + "</div>" +
      '<p class="rv-desc">' + monster.desc + "</p>" +
      '<button class="btn-primary" id="btn-collect">收入图鉴</button>';
    $("#reveal-card").style.setProperty("--rv", r.color + "55");

    const modal = $("#reveal-modal");
    modal.hidden = false;
    requestAnimationFrame(() => {
      setTimeout(() => {
        modal.querySelectorAll(".st-fill").forEach((f, i) => {
          setTimeout(() => { f.style.width = f.dataset.w + "%"; }, i * 90);
        });
      }, 300);
    });
    $("#btn-collect").addEventListener("click", closeReveal);
  }

  function closeReveal() {
    $("#reveal-modal").hidden = true;
    Sfx.click();
    if (foundCount() === MONSTERS.length) {
      toast("🎉 恭喜！全图鉴达成！");
    }
  }

  function renderPartner() {
    const el = $("#partner");
    if (!state.last) {
      el.hidden = true;
      return;
    }
    const m = MONSTER_MAP[state.last];
    el.hidden = false;
    el.innerHTML = '<span class="partner-art">' + m.svg() + "</span>" +
      '<span class="partner-name">最近伙伴：<b>' + m.name + "</b> × " + (state.found[m.id] || 0) + "</span>";
  }

  function makeStars() {
    const wrap = $("#stars");
    for (let i = 0; i < 70; i++) {
      const s = document.createElement("span");
      s.className = "star";
      const size = Math.random() * 2.5 + 1;
      s.style.cssText =
        "left:" + Math.random() * 100 + "%;top:" + Math.random() * 100 + "%" +
        ";width:" + size + "px;height:" + size + "px" +
        ";animation-delay:" + Math.random() * 3 + "s;animation-duration:" + (2 + Math.random() * 3) + "s";
      wrap.appendChild(s);
    }
  }

  function updateSoundBtn() {
    $("#btn-sound").textContent = state.muted ? "🔇" : "🔊";
  }

  function resetAll() {
    localStorage.removeItem(SAVE_KEY);
    state.found = {};
    state.last = null;
    state.pot = [];
    state.busy = false;
    state.inventory = defaultInventory();
    state.placed = [];
    state.chestCap = 3;
    resetStir();
    buildMaterialGrid();
    renderSlots();
    updateBadge();
    renderPartner();
    Codex.render();
    toast("进度已重置，重新开始炼金吧！");
  }

  function switchPage(id) {
    document.querySelectorAll(".page").forEach(p => { p.hidden = p.id !== id; });
    document.querySelectorAll(".nav-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.page === id);
    });
    if (id === "page-map") MapScene.open();
    else MapScene.close();
    if (id === "page-codex") Codex.open();
  }

  window.__magicPotApi = {
    save,
    toast,
    addMaterials(gains) {
      Object.keys(gains).forEach(id => {
        state.inventory[id] = (state.inventory[id] || 0) + gains[id];
      });
      updateMatCounts();
      save();
    }
  };

  function init() {
    window.__magicPotState = state;
    window.__magicPotReset = resetAll;
    load();
    Sfx.setMuted(state.muted);
    updateSoundBtn();
    buildMaterialGrid();
    makeWand();
    bindStir();
    renderSlots();
    updateBadge();
    renderPartner();
    makeStars();
    Codex.init();
    MapScene.init();

    $("#btn-clear").addEventListener("click", clearPot);
    $("#btn-sound").addEventListener("click", () => {
      state.muted = !state.muted;
      Sfx.setMuted(state.muted);
      updateSoundBtn();
      save();
    });
    document.querySelectorAll(".nav-btn").forEach(b => {
      b.addEventListener("click", () => {
        Sfx.click();
        switchPage(b.dataset.page);
      });
    });

    $("#reveal-modal").addEventListener("click", e => {
      if (e.target === e.currentTarget) closeReveal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !$("#reveal-modal").hidden) closeReveal();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
