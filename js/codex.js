const Codex = (() => {
  let resetArmed = false;
  let resetTimer = null;

  function st() {
    return window.__magicPotState;
  }

  function card(m) {
    const state = st();
    const found = state.found[m.id];
    const r = RARITY[m.rarity];
    if (found) {
      const recipe = m.recipe.length
        ? m.recipe.map(id => '<span class="mat-icon" title="' + MATERIAL_MAP[id].name + '">' + matIcon(id) + "</span>").join('<span class="plus">＋</span>')
        : '<span class="qm">神秘混沌</span>';
      return '<div class="cd-card" style="--rd:' + r.color + '">' +
        '<div class="art">' + m.svg() + "</div>" +
        '<div class="cd-name">' + m.name + "</div>" +
        '<div class="cd-recipe">' + recipe + "</div>" +
        '<span class="cd-count">× ' + found + " 次炼成</span>" +
        "</div>";
    }
    const qm = m.recipe.length
      ? m.recipe.map(() => '<span class="qm">？？</span>').join('<span class="plus">＋</span>')
      : "";
    return '<div class="cd-card locked">' +
      '<div class="art">' + m.svg() + "</div>" +
      '<div class="cd-name">？？？</div>' +
      '<div class="cd-recipe">' + qm + "</div>" +
      '<p class="cd-hint">' + m.hint + "</p>" +
      "</div>";
  }

  function render() {
    const state = st();
    const body = document.getElementById("codex-body");
    const total = MONSTERS.length;
    const n = Object.keys(state.found).filter(id => MONSTER_MAP[id]).length;
    document.getElementById("codex-progress-text").textContent = "已发现 " + n + " / " + total;
    document.getElementById("codex-progress-pct").textContent = Math.round(n / total * 100) + "%";
    setTimeout(() => {
      document.getElementById("codex-progress-fill").style.width = (n / total * 100) + "%";
    }, 50);

    const order = ["legend", "epic", "rare", "common"];
    const names = { legend: "传说 · LEGEND", epic: "史诗 · EPIC", rare: "稀有 · RARE", common: "普通 · COMMON" };
    body.innerHTML = order.map(rk =>
      '<section class="rarity-section">' +
        '<h3 class="rarity-title" style="--rd:' + RARITY[rk].color + '"><span class="rarity-dot"></span>' + names[rk] + "</h3>" +
        '<div class="codex-grid">' +
          MONSTERS.filter(m => m.rarity === rk).map(card).join("") +
        "</div>" +
      "</section>"
    ).join("");

    disarmReset();
  }

  function disarmReset() {
    resetArmed = false;
    clearTimeout(resetTimer);
    document.getElementById("btn-reset").textContent = "🗑 重置进度";
  }

  function bindReset() {
    document.getElementById("btn-reset").addEventListener("click", () => {
      if (!resetArmed) {
        resetArmed = true;
        document.getElementById("btn-reset").textContent = "⚠️ 再点一次确认清空！";
        clearTimeout(resetTimer);
        resetTimer = setTimeout(disarmReset, 3000);
        return;
      }
      disarmReset();
      window.__magicPotReset();
    });
  }

  return {
    open() {
      render();
    },
    close() {},
    render,
    init() {
      bindReset();
    }
  };
})();
