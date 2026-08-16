const RARITY = {
  common: { name: "普通", rank: 0, color: "#94a3b8" },
  rare:   { name: "稀有", rank: 1, color: "#4dabf7" },
  epic:   { name: "史诗", rank: 2, color: "#b197fc" },
  legend: { name: "传说", rank: 3, color: "#fcc419" }
};

function mEye(x, y, r, px, py, pr, pupil) {
  const p = pupil || "#2b2735";
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#2b2735" stroke-width="2.5"/>' +
    '<circle cx="' + (x + px) + '" cy="' + (y + py) + '" r="' + pr + '" fill="' + p + '"/>' +
    '<circle cx="' + (x + px - pr * 0.35) + '" cy="' + (y + py - pr * 0.35) + '" r="' + (pr * 0.32) + '" fill="#fff"/>';
}

function mShadow(x, y, rx, ry) {
  return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="rgba(15,8,35,0.3)"/>';
}

function star4(x, y, r, color, opacity) {
  const k = r * 0.22;
  return '<path d="M' + x + ' ' + (y - r) + ' C' + (x + k) + ' ' + (y - k) + ' ' + (x + k) + ' ' + (y - k) + ' ' + (x + r) + ' ' + y +
    ' C' + (x + k) + ' ' + (y + k) + ' ' + (x + k) + ' ' + (y + k) + ' ' + x + ' ' + (y + r) +
    ' C' + (x - k) + ' ' + (y + k) + ' ' + (x - k) + ' ' + (y + k) + ' ' + (x - r) + ' ' + y +
    ' C' + (x - k) + ' ' + (y - k) + ' ' + (x - k) + ' ' + (y - k) + ' ' + x + ' ' + (y - r) +
    ' Z" fill="' + color + '"' + (opacity != null ? ' opacity="' + opacity + '"' : '') + '/>';
}

const MONSTERS = [
  {
    id: "mud-blob",
    name: "泥巴怪",
    rarity: "common",
    recipe: [],
    stats: { atk: 20, def: 30, spd: 15, mag: 10 },
    desc: "炼金失败的产物。虽然软趴趴的，但它对目前的生活很满意。",
    hint: "随便丢两三种材料，总会有……惊喜？",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mb-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9a7a5b"/><stop offset="1" stop-color="#6e5238"/>
        </linearGradient>
      </defs>
      ${mShadow(100, 178, 52, 10)}
      <circle cx="52" cy="152" r="7" fill="#7d6045"/>
      <circle cx="150" cy="144" r="5" fill="#7d6045"/>
      <path d="M100 46 C138 46 158 80 157 116 C156 152 132 172 100 172 C68 172 44 152 43 116 C42 80 62 46 100 46 Z" fill="url(#mb-b)" stroke="#463222" stroke-width="3.5"/>
      <circle cx="72" cy="122" r="6" fill="#7d6045"/>
      <circle cx="132" cy="142" r="5" fill="#7d6045"/>
      <path d="M100 48 C100 38 99 32 96 26" fill="none" stroke="#3e8e5a" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M96 26 C88 20 78 21 76 27 C84 31 92 30 96 26 Z" fill="#55b06a"/>
      <path d="M96 26 C102 17 111 17 114 22 C108 28 100 29 96 26 Z" fill="#6cc27a"/>
      ${mEye(80, 96, 13, 2, 3, 6)}
      ${mEye(120, 96, 13, 2, 3, 6)}
      <circle cx="61" cy="118" r="6" fill="#e58f8f" opacity="0.5"/>
      <circle cx="139" cy="118" r="6" fill="#e58f8f" opacity="0.5"/>
      <path d="M86 126 Q100 138 114 126" fill="none" stroke="#463222" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="45" cy="134" rx="10" ry="7" fill="#8a6a4f" stroke="#463222" stroke-width="3"/>
      <ellipse cx="155" cy="134" rx="10" ry="7" fill="#8a6a4f" stroke="#463222" stroke-width="3"/>
    </svg>`
  },
  {
    id: "lava-rex",
    name: "熔岩暴龙",
    rarity: "rare",
    recipe: ["lava", "tooth"],
    stats: { atk: 92, def: 68, spd: 55, mag: 40 },
    desc: "血脉中翻滚着岩浆，打喷嚏时会喷出火山弹。",
    hint: "炙热的大河配上远古的利牙。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lr-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffa94d"/><stop offset="1" stop-color="#e8590c"/>
        </linearGradient>
      </defs>
      ${mShadow(100, 184, 56, 9)}
      <path d="M138 150 C168 148 184 128 182 100 C181 90 173 88 169 97 C164 117 150 128 130 131 Z" fill="#e8590c" stroke="#99350b" stroke-width="3"/>
      <polygon points="148,132 158,116 164,132" fill="#4a3b45" stroke="#2b2230" stroke-width="2.5"/>
      <path d="M74 70 C104 58 138 74 146 106 C152 132 140 158 112 162 C84 166 62 150 58 122 C55 100 58 78 74 70 Z" fill="url(#lr-b)" stroke="#99350b" stroke-width="3.5"/>
      <ellipse cx="94" cy="138" rx="28" ry="20" fill="#ffd8a8" opacity="0.9"/>
      <polygon points="78,68 86,44 98,64" fill="#4a3b45" stroke="#2b2230" stroke-width="2.5"/>
      <polygon points="102,61 114,37 126,58" fill="#4a3b45" stroke="#2b2230" stroke-width="2.5"/>
      <polygon points="128,62 144,44 152,66" fill="#4a3b45" stroke="#2b2230" stroke-width="2.5"/>
      <path d="M87 47 L92 58 M112 41 L114 54 M137 50 L136 60" stroke="#ff922b" stroke-width="2" stroke-linecap="round"/>
      <path d="M84 96 L94 106 L88 116 M118 118 L128 126 L124 136" fill="none" stroke="#ffd43b" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="62" cy="88" r="30" fill="url(#lr-b)" stroke="#99350b" stroke-width="3.5"/>
      <path d="M40 80 C26 80 18 88 20 96 C22 104 32 106 44 102 L54 96 Z" fill="#ff922b" stroke="#99350b" stroke-width="3"/>
      <circle cx="28" cy="88" r="2" fill="#7a2d06"/>
      <polygon points="42,101 45,108 48,101" fill="#fff"/>
      <polygon points="49,101 52,107 55,100" fill="#fff"/>
      <path d="M52 70 L80 74" stroke="#99350b" stroke-width="3.5" stroke-linecap="round"/>
      ${mEye(66, 80, 9, 1, 2, 4.5)}
      <path d="M84 112 C76 114 72 120 74 127" fill="none" stroke="#e8590c" stroke-width="8" stroke-linecap="round"/>
      <path d="M72 126 l-4 4 M74 127 l0 5" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="76" y="150" width="19" height="27" rx="8" fill="#e8590c" stroke="#99350b" stroke-width="3"/>
      <rect x="110" y="150" width="19" height="27" rx="8" fill="#e8590c" stroke="#99350b" stroke-width="3"/>
      <polygon points="78,176 83,184 88,176" fill="#fff"/>
      <polygon points="86,176 91,184 96,176" fill="#fff"/>
      <polygon points="112,176 117,184 122,176" fill="#fff"/>
      <polygon points="120,176 125,184 130,176" fill="#fff"/>
    </svg>`
  },
  {
    id: "thunder-raptor",
    name: "雷鸣迅猛龙",
    rarity: "rare",
    recipe: ["lightning", "tooth"],
    stats: { atk: 70, def: 50, spd: 95, mag: 45 },
    desc: "跑得比雷声还快，你先看到它，然后才听到脚步声。",
    hint: "让雷霆咬进利齿之中。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tr-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#fcc419"/>
        </linearGradient>
      </defs>
      ${mShadow(104, 182, 52, 9)}
      <path d="M138 130 C166 138 184 130 192 110 C188 105 179 107 175 114 C164 124 150 126 138 122 Z" fill="#ffe066" stroke="#8a6d1a" stroke-width="3"/>
      <polygon points="190,112 198,96 196,116" fill="#1971c2"/>
      <polygon points="184,118 190,100 178,114" fill="#74c0fc"/>
      <polygon points="176,124 178,106 168,118" fill="#1971c2"/>
      <ellipse cx="108" cy="112" rx="34" ry="42" transform="rotate(16 108 112)" fill="url(#tr-b)" stroke="#8a6d1a" stroke-width="3.5"/>
      <polygon points="118,96 104,120 114,120 106,140 128,114 117,114 126,96" fill="#74c0fc" stroke="#1971c2" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M94 78 C90 62 94 48 104 40" fill="none" stroke="#8a6d1a" stroke-width="20" stroke-linecap="round"/>
      <path d="M94 78 C90 62 94 48 104 40" fill="none" stroke="#ffe066" stroke-width="14" stroke-linecap="round"/>
      <polygon points="100,36 88,20 102,30" fill="#1971c2"/>
      <polygon points="106,32 102,14 114,28" fill="#74c0fc"/>
      <ellipse cx="112" cy="42" rx="21" ry="16" fill="#ffe066" stroke="#8a6d1a" stroke-width="3.5"/>
      <path d="M128 40 C140 40 146 46 144 52 C140 56 130 54 126 50 Z" fill="#ffe066" stroke="#8a6d1a" stroke-width="3"/>
      <polygon points="132,50 136,56 140,50" fill="#fff"/>
      <path d="M104 30 L92 22" stroke="#8a6d1a" stroke-width="2.5" stroke-linecap="round"/>
      ${mEye(114, 40, 7, 1, 1, 3.5)}
      <path d="M96 96 L84 102 M100 104 L90 112" stroke="#1971c2" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M92 142 C84 152 82 160 88 170 L102 170 C98 162 100 152 106 146 Z" fill="#ffe066" stroke="#8a6d1a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M86 170 L104 170 L102 176 L84 176 Z" fill="#fcc419" stroke="#8a6d1a" stroke-width="3"/>
      <path d="M86 176 C77 176 73 170 76 163 C80 168 84 171 88 173 Z" fill="#fff" stroke="#8a6d1a" stroke-width="2.5"/>
      <path d="M112 144 C106 154 106 162 110 170 L122 170 C119 162 120 154 126 148 Z" fill="#ffe066" stroke="#8a6d1a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M108 170 L124 170 L122 176 L106 176 Z" fill="#fcc419" stroke="#8a6d1a" stroke-width="3"/>
      ${star4(34, 60, 8, "#ffd93c", 0.9)}
      ${star4(160, 46, 6, "#74c0fc", 0.9)}
    </svg>`
  },
  {
    id: "swamp-serpent",
    name: "沼泽毒蟒",
    rarity: "rare",
    recipe: ["slime", "fern"],
    stats: { atk: 65, def: 55, spd: 70, mag: 60 },
    desc: "沼泽深处的主宰，喷出的毒液能让蕨类林一夜枯萎。",
    hint: "剧毒在古老的蕨叶间流淌。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ss-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8bc53f"/><stop offset="1" stop-color="#5c940d"/>
        </linearGradient>
      </defs>
      ${mShadow(100, 184, 58, 9)}
      <path d="M30 158 Q22 146 26 136 Q34 142 40 152 Z" fill="#55b06a"/>
      <path d="M32 156 Q26 144 30 132 Q36 140 40 150 Z" fill="#6cc27a"/>
      <path d="M166 156 Q176 146 172 134 Q164 142 158 152 Z" fill="#55b06a"/>
      <path d="M168 154 Q176 144 172 132 Q166 140 162 150 Z" fill="#6cc27a"/>
      <ellipse cx="100" cy="162" rx="54" ry="17" fill="url(#ss-b)" stroke="#3f6212" stroke-width="3.5"/>
      <ellipse cx="100" cy="147" rx="38" ry="13" fill="url(#ss-b)" stroke="#3f6212" stroke-width="3.5"/>
      <path d="M64 152 C54 122 66 96 92 84 C112 75 118 60 110 46" fill="none" stroke="#3f6212" stroke-width="23" stroke-linecap="round"/>
      <path d="M64 152 C54 122 66 96 92 84 C112 75 118 60 110 46" fill="none" stroke="#8bc53f" stroke-width="16" stroke-linecap="round"/>
      <path d="M70 46 C56 36 56 18 72 13 C88 8 100 20 98 34 C96 44 82 52 70 46 Z" fill="#8bc53f" stroke="#3f6212" stroke-width="3.5"/>
      <circle cx="76" cy="26" r="6.5" fill="#fff" stroke="#3f6212" stroke-width="2.5"/>
      <ellipse cx="77" cy="26" rx="2" ry="4.5" fill="#2b2735"/>
      <circle cx="90" cy="30" r="6" fill="#fff" stroke="#3f6212" stroke-width="2.5"/>
      <ellipse cx="91" cy="30" rx="2" ry="4" fill="#2b2735"/>
      <path d="M98 34 C108 34 116 38 120 36 M120 36 L126 32 M120 36 L125 41" fill="none" stroke="#9c36b5" stroke-width="2.5" stroke-linecap="round"/>
      <polygon points="92,44 95,51 98,44" fill="#fff"/>
      <path d="M112 40 q3 7 0 11 q-4 -4 0 -11" fill="#7048e8"/>
      <path d="M72 156 q7 -9 14 0 M96 152 q7 -9 14 0 M120 156 q7 -9 14 0" fill="none" stroke="#d8f5a2" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
      <circle cx="82" cy="118" r="3" fill="#5c940d"/><circle cx="94" cy="100" r="3" fill="#5c940d"/><circle cx="104" cy="86" r="3" fill="#5c940d"/>
    </svg>`
  },
  {
    id: "abyss-mosasaur",
    name: "深海沧龙",
    rarity: "rare",
    recipe: ["water", "tooth"],
    stats: { atk: 85, def: 60, spd: 75, mag: 35 },
    desc: "深渊之王，传说它的背鳍劈开过台风。",
    hint: "把利牙沉入无光的深渊。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="am-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4dabf7"/><stop offset="1" stop-color="#1864ab"/>
        </linearGradient>
        <linearGradient id="am-w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4dabf7"/><stop offset="1" stop-color="#123b6b"/>
        </linearGradient>
      </defs>
      <path d="M48 146 C36 156 22 156 12 146 C24 143 30 139 34 132 C38 140 44 144 48 146 Z" fill="#1971c2" stroke="#14496f" stroke-width="3"/>
      <path d="M46 150 C40 116 64 88 96 78 C122 70 142 76 152 90" fill="none" stroke="#14496f" stroke-width="35" stroke-linecap="round"/>
      <path d="M46 150 C40 116 64 88 96 78 C122 70 142 76 152 90" fill="none" stroke="url(#am-b)" stroke-width="27" stroke-linecap="round"/>
      <path d="M84 88 L92 58 L108 80 Z" fill="#1971c2" stroke="#14496f" stroke-width="3"/>
      <path d="M70 132 C60 142 58 152 64 160 C72 154 76 144 76 134 Z" fill="#4dabf7" stroke="#14496f" stroke-width="3"/>
      <circle cx="150" cy="86" r="20" fill="url(#am-b)" stroke="#14496f" stroke-width="3.5"/>
      <path d="M162 76 C176 72 190 78 192 87 C190 92 178 92 168 88 Z" fill="#4dabf7" stroke="#14496f" stroke-width="3"/>
      <path d="M166 94 C176 100 186 98 190 93 C189 103 178 108 166 102 Z" fill="#4dabf7" stroke="#14496f" stroke-width="3"/>
      <polygon points="162,88 166,95 170,88" fill="#fff"/>
      <polygon points="172,90 176,96 180,90" fill="#fff"/>
      <polygon points="182,91 186,96 190,91" fill="#fff"/>
      <path d="M138 74 L152 78" stroke="#14496f" stroke-width="3" stroke-linecap="round"/>
      ${mEye(150, 82, 6, 1, 1, 3)}
      <circle cx="42" cy="150" r="4" fill="#d0ebff" opacity="0.8"/>
      <circle cx="56" cy="158" r="3" fill="#d0ebff" opacity="0.7"/>
      <circle cx="34" cy="160" r="2.5" fill="#d0ebff" opacity="0.6"/>
      <path d="M6 166 C26 154 46 178 66 166 C86 154 106 178 126 166 C146 154 166 178 194 166 L194 192 L6 192 Z" fill="url(#am-w)" stroke="#123b6b" stroke-width="3"/>
      <circle cx="30" cy="164" r="3.5" fill="#fff" opacity="0.75"/>
      <circle cx="86" cy="163" r="3" fill="#fff" opacity="0.7"/>
      <circle cx="146" cy="164" r="3.5" fill="#fff" opacity="0.75"/>
    </svg>`
  },
  {
    id: "frost-anky",
    name: "冰晶甲龙",
    rarity: "rare",
    recipe: ["ice", "bone"],
    stats: { atk: 60, def: 95, spd: 35, mag: 45 },
    desc: "背负冰川而行，尾巴一挥能敲碎一座小山。",
    hint: "寒冰覆盖远古的骸骨。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fa-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#a5d8ff"/><stop offset="1" stop-color="#74c0fc"/>
        </linearGradient>
      </defs>
      ${mShadow(102, 170, 58, 8)}
      <path d="M148 132 C170 128 184 118 188 102 L174 96 C168 110 158 116 144 118 Z" fill="#74c0fc" stroke="#2f6fae" stroke-width="3.5"/>
      <polygon points="188,88 198,100 188,112 178,100" fill="#d0ebff" stroke="#2f6fae" stroke-width="3"/>
      <polygon points="176,112 182,120 174,124" fill="#a5d8ff" stroke="#2f6fae" stroke-width="2.5"/>
      <path d="M52 140 C48 106 66 80 100 78 C134 80 152 106 148 140 C120 148 80 148 52 140 Z" fill="url(#fa-b)" stroke="#2f6fae" stroke-width="3.5"/>
      <polygon points="58,106 66,78 74,104" fill="#d0ebff" stroke="#2f6fae" stroke-width="2.5"/>
      <polygon points="74,92 82,62 90,90" fill="#d0ebff" stroke="#2f6fae" stroke-width="2.5"/>
      <polygon points="92,86 100,54 108,86" fill="#d0ebff" stroke="#2f6fae" stroke-width="2.5"/>
      <polygon points="110,90 118,62 126,92" fill="#d0ebff" stroke="#2f6fae" stroke-width="2.5"/>
      <polygon points="126,104 134,78 142,106" fill="#d0ebff" stroke="#2f6fae" stroke-width="2.5"/>
      <path d="M100 60 L100 78 M82 68 L86 78 M118 68 L114 78" stroke="#4dabf7" stroke-width="2" stroke-linecap="round"/>
      <path d="M52 140 C40 140 28 132 28 122 C28 113 38 109 50 112 L60 118 Z" fill="#74c0fc" stroke="#2f6fae" stroke-width="3.5"/>
      <path d="M28 118 C20 117 15 121 17 126 C21 131 30 130 36 126 Z" fill="#d0ebff" stroke="#2f6fae" stroke-width="3"/>
      ${mEye(44, 124, 6, 1, 1, 3)}
      <rect x="62" y="140" width="15" height="24" rx="6" fill="#74c0fc" stroke="#2f6fae" stroke-width="3"/>
      <rect x="90" y="142" width="15" height="24" rx="6" fill="#74c0fc" stroke="#2f6fae" stroke-width="3"/>
      <rect x="118" y="142" width="15" height="24" rx="6" fill="#74c0fc" stroke="#2f6fae" stroke-width="3"/>
      <rect x="88" y="142" width="15" height="24" rx="6" fill="#74c0fc" stroke="#2f6fae" stroke-width="3"/>
      ${star4(30, 60, 7, "#e7f5ff", 0.9)}
      ${star4(168, 66, 6, "#e7f5ff", 0.85)}
      <circle cx="52" cy="52" r="2.5" fill="#fff" opacity="0.8"/>
    </svg>`
  },
  {
    id: "mush-titan",
    name: "菇菇巨像",
    rarity: "rare",
    recipe: ["mushroom", "fern"],
    stats: { atk: 45, def: 85, spd: 25, mag: 80 },
    desc: "一座会走路的蘑菇山，睡着的时候孢子会发光。",
    hint: "孢子落在亿年的蕨类上。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mt-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9ccf74"/><stop offset="1" stop-color="#5f9e46"/>
        </linearGradient>
      </defs>
      ${mShadow(100, 180, 54, 9)}
      <path d="M56 168 C48 120 66 84 100 82 C134 84 152 120 144 168 Z" fill="url(#mt-b)" stroke="#43682c" stroke-width="3.5"/>
      <ellipse cx="78" cy="106" rx="12" ry="7" fill="#8fbf6a" opacity="0.9"/>
      <ellipse cx="124" cy="120" rx="14" ry="8" fill="#b7dc97" opacity="0.7"/>
      <path d="M100 74 L100 88" stroke="#d8bd8f" stroke-width="3"/>
      <path d="M82 76 C84 58 100 48 112 52 C124 56 128 68 126 78 C112 84 96 84 82 76 Z" fill="#e03131" stroke="#a61e1e" stroke-width="3.5"/>
      <rect x="94" y="76" width="12" height="14" rx="4" fill="#f4e3c1" stroke="#c9a86d" stroke-width="2.5"/>
      <circle cx="97" cy="60" r="3.5" fill="#fff" opacity="0.85"/>
      <circle cx="110" cy="66" r="2.5" fill="#fff" opacity="0.85"/>
      <path d="M64 86 C62 74 70 66 78 68 C86 70 88 78 86 86 C78 90 70 90 64 86 Z" fill="#e03131" stroke="#a61e1e" stroke-width="3"/>
      <circle cx="72" cy="76" r="2.2" fill="#fff" opacity="0.85"/>
      <path d="M120 88 C120 78 128 72 136 74 C142 76 144 84 142 90 C134 94 126 93 120 88 Z" fill="#a61e1e" stroke="#8a1616" stroke-width="3"/>
      <circle cx="130" cy="80" r="2" fill="#fff" opacity="0.85"/>
      ${mEye(84, 132, 8, 1, 2, 4)}
      ${mEye(116, 132, 8, 1, 2, 4)}
      <circle cx="70" cy="146" r="5" fill="#ff8787" opacity="0.5"/>
      <circle cx="130" cy="146" r="5" fill="#ff8787" opacity="0.5"/>
      <path d="M92 148 Q100 155 108 148" fill="none" stroke="#3a5a24" stroke-width="3" stroke-linecap="round"/>
      <rect x="74" y="160" width="20" height="18" rx="7" fill="#5f9e46" stroke="#43682c" stroke-width="3"/>
      <rect x="106" y="160" width="20" height="18" rx="7" fill="#5f9e46" stroke="#43682c" stroke-width="3"/>
      <circle cx="66" cy="46" r="3" fill="#ffe3e3" opacity="0.8"/>
      <circle cx="134" cy="42" r="2.5" fill="#ffe3e3" opacity="0.8"/>
      <circle cx="152" cy="60" r="2" fill="#ffe3e3" opacity="0.7"/>
    </svg>`
  },
  {
    id: "sky-pterror",
    name: "翼空飞灵",
    rarity: "rare",
    recipe: ["feather", "lightning"],
    stats: { atk: 58, def: 45, spd: 92, mag: 55 },
    desc: "乘着雷暴飞行的空中猎手，翼尖能划出闪电。",
    hint: "羽翼与惊雷共舞。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sp-w" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#e3fafc"/><stop offset="1" stop-color="#66d9e8"/>
        </linearGradient>
      </defs>
      <path d="M96 96 C70 84 40 78 14 88 C24 96 22 108 12 118 C40 124 68 120 92 112 Z" fill="url(#sp-w)" stroke="#2a8f9d" stroke-width="3.5"/>
      <path d="M104 96 C130 84 160 78 186 88 C176 96 178 108 188 118 C160 124 132 120 108 112 Z" fill="url(#sp-w)" stroke="#2a8f9d" stroke-width="3.5"/>
      <path d="M38 94 L46 104 L39 104 L49 116" fill="none" stroke="#ffd93c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M162 94 L154 104 L161 104 L151 116" fill="none" stroke="#ffd93c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M100 64 C104 48 118 42 130 46 C126 56 116 63 106 66 Z" fill="#66d9e8" stroke="#2a8f9d" stroke-width="3"/>
      <ellipse cx="100" cy="108" rx="18" ry="24" fill="#e7f5ff" stroke="#2a8f9d" stroke-width="3.5"/>
      <path d="M100 132 L88 152 L100 145 L112 152 Z" fill="#66d9e8" stroke="#2a8f9d" stroke-width="3"/>
      <circle cx="100" cy="80" r="16" fill="#e7f5ff" stroke="#2a8f9d" stroke-width="3.5"/>
      <polygon points="112,84 128,90 112,96" fill="#ffd43b" stroke="#b8860b" stroke-width="2.5"/>
      ${mEye(93, 78, 5, 1, 1, 2.5)}
      ${mEye(105, 78, 5, -0.5, 1, 2.5)}
      <path d="M92 130 L86 138 M108 130 L114 138" stroke="#2a8f9d" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="42" cy="162" rx="16" ry="7" fill="#fff" opacity="0.65"/>
      <ellipse cx="58" cy="158" rx="10" ry="5" fill="#fff" opacity="0.5"/>
      <ellipse cx="156" cy="152" rx="14" ry="6" fill="#fff" opacity="0.6"/>
      ${star4(64, 56, 7, "#ffd93c", 0.9)}
      ${star4(140, 58, 6, "#ffd93c", 0.9)}
    </svg>`
  },
  {
    id: "amber-beetle",
    name: "琥珀甲虫兽",
    rarity: "rare",
    recipe: ["amber", "bone"],
    stats: { atk: 72, def: 88, spd: 30, mag: 35 },
    desc: "壳里封印着它的祖先，据说已经有六千五百万年。",
    hint: "琥珀包裹住沉睡的骸骨。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ab-s" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stop-color="#ffe08a"/><stop offset="0.6" stop-color="#ffb020"/><stop offset="1" stop-color="#d97706"/>
        </radialGradient>
      </defs>
      ${mShadow(100, 182, 46, 8)}
      <path d="M74 128 C60 132 50 142 46 156" fill="none" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>
      <path d="M126 128 C140 132 150 142 154 156" fill="none" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>
      <path d="M82 140 C74 148 70 158 70 168" fill="none" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>
      <path d="M118 140 C126 148 130 158 130 168" fill="none" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>
      <path d="M92 146 C88 154 88 162 90 170" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>
      <path d="M108 146 C112 154 112 162 110 170" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>
      <path d="M100 86 C100 66 96 50 86 38 M86 38 C82 30 74 28 68 31 M86 38 C88 28 94 24 101 23" fill="none" stroke="#573617" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="100" cy="94" rx="21" ry="17" fill="#7a4f26" stroke="#573617" stroke-width="3.5"/>
      <path d="M84 102 C80 108 82 112 88 113 M116 102 C120 108 118 112 112 113" fill="none" stroke="#573617" stroke-width="3.5" stroke-linecap="round"/>
      ${mEye(89, 92, 6, 0, 1, 3)}
      ${mEye(111, 92, 6, 0, 1, 3)}
      <ellipse cx="100" cy="130" rx="41" ry="35" fill="url(#ab-s)" stroke="#b45f0d" stroke-width="3.5"/>
      <path d="M100 97 C95 112 95 146 100 164" fill="none" stroke="#b45f0d" stroke-width="3"/>
      <g opacity="0.85">
        <ellipse cx="100" cy="128" rx="11" ry="6.5" fill="#573617"/>
        <circle cx="88" cy="126" r="3.5" fill="#573617"/>
        <path d="M90 130 L82 126 M90 132 L83 134 M110 130 L118 126 M110 132 L117 134" stroke="#573617" stroke-width="2" stroke-linecap="round"/>
        <path d="M91 124 Q100 119 109 124" fill="none" stroke="#573617" stroke-width="1.5"/>
      </g>
      <ellipse cx="100" cy="128" rx="16" ry="9" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.3"/>
      <path d="M72 112 C64 118 62 128 66 138" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
      ${star4(146, 96, 6, "#ffe08a", 0.9)}
      ${star4(56, 116, 5, "#ffe08a", 0.9)}
    </svg>`
  },
  {
    id: "meteor-dragon",
    name: "陨星巨龙",
    rarity: "epic",
    recipe: ["meteor", "lava"],
    stats: { atk: 95, def: 72, spd: 70, mag: 68 },
    desc: "衔着陨星而生的龙，夜晚会吸引整片星空的目光。",
    hint: "天外的碎片坠入熔岩。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="md-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5f3dc4"/><stop offset="1" stop-color="#3b2f78"/>
        </linearGradient>
        <radialGradient id="md-o" cx="0.4" cy="0.35" r="0.9">
          <stop offset="0" stop-color="#ffd166"/><stop offset="0.6" stop-color="#ff922b"/><stop offset="1" stop-color="#e8590c"/>
        </radialGradient>
      </defs>
      ${mShadow(104, 184, 54, 9)}
      <path d="M170 84 C160 68 146 60 132 62 C144 70 150 78 152 88 Z" fill="#e8590c" opacity="0.85"/>
      <path d="M166 84 C158 72 148 66 138 66 C146 74 150 80 152 88 Z" fill="#ff922b"/>
      <path d="M140 140 C166 138 180 122 178 100" fill="none" stroke="#241b47" stroke-width="17" stroke-linecap="round"/>
      <path d="M140 140 C166 138 180 122 178 100" fill="none" stroke="url(#md-b)" stroke-width="11" stroke-linecap="round"/>
      <circle cx="178" cy="94" r="15" fill="url(#md-o)" stroke="#b4530b" stroke-width="3"/>
      <circle cx="173" cy="89" r="3.5" fill="#fff7e0" opacity="0.9"/>
      <path d="M76 84 C64 56 40 44 16 46 C28 58 30 72 24 86 C42 92 62 92 78 90 Z" fill="#3b2f78" stroke="#241b47" stroke-width="3.5"/>
      <path d="M60 78 L34 60 M66 84 L40 74" stroke="#241b47" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M78 104 C64 96 58 84 62 70" fill="none" stroke="#241b47" stroke-width="25" stroke-linecap="round"/>
      <path d="M78 104 C64 96 58 84 62 70" fill="none" stroke="url(#md-b)" stroke-width="18" stroke-linecap="round"/>
      <path d="M62 70 C50 62 36 62 27 70 C21 77 24 85 33 89 C44 93 56 91 63 84 Z" fill="#5f3dc4" stroke="#241b47" stroke-width="3.5"/>
      <path d="M54 64 L42 48 M66 60 L60 44" stroke="#ffd43b" stroke-width="5" stroke-linecap="round"/>
      ${mEye(47, 74, 6, 1, 1, 3, "#ffd43b")}
      <polygon points="33,87 37,93 41,87" fill="#fff"/>
      <ellipse cx="104" cy="120" rx="38" ry="34" fill="url(#md-b)" stroke="#241b47" stroke-width="3.5"/>
      <polygon points="76,94 82,80 88,94" fill="#ffd43b"/>
      <polygon points="92,88 100,74 108,88" fill="#ffd43b"/>
      <polygon points="112,92 120,80 126,94" fill="#ffd43b"/>
      <circle cx="92" cy="124" r="13" fill="#ffd166" opacity="0.92"/>
      <circle cx="92" cy="124" r="6" fill="#fff7e0"/>
      <rect x="80" y="148" width="17" height="27" rx="7" fill="#5f3dc4" stroke="#241b47" stroke-width="3.5"/>
      <rect x="112" y="148" width="17" height="27" rx="7" fill="#5f3dc4" stroke="#241b47" stroke-width="3.5"/>
      <polygon points="81,174 86,182 91,174" fill="#fff"/>
      <polygon points="113,174 118,182 123,174" fill="#fff"/>
      ${star4(30, 28, 7, "#ffd166", 0.95)}
      ${star4(152, 34, 6, "#fff", 0.9)}
      ${star4(120, 22, 5, "#ffd166", 0.85)}
    </svg>`
  },
  {
    id: "bone-phantom",
    name: "幽骨龙",
    rarity: "epic",
    recipe: ["bone", "slime", "tooth"],
    stats: { atk: 80, def: 58, spd: 85, mag: 78 },
    desc: "由执念凝聚的骨之亡灵，在月圆之夜低声嘶鸣。",
    hint: "骸骨、剧毒与利牙的三重诅咒。（三材料）",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bp-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b2f2f7"/><stop offset="1" stop-color="#66d9e8"/>
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="112" rx="72" ry="62" fill="#3bc9db" opacity="0.09"/>
      <ellipse cx="100" cy="112" rx="52" ry="46" fill="#3bc9db" opacity="0.09"/>
      <path d="M100 58 C132 62 148 92 144 124 C142 148 124 160 100 158 C86 160 74 154 66 144 L58 158 L74 150 L82 164 L100 154 L118 164 L126 150 L142 158 L134 144 C126 154 114 160 100 158 C76 160 58 148 56 124 C52 92 68 62 100 58 Z" fill="url(#bp-b)" opacity="0.5" stroke="#3bc9db" stroke-width="3.5"/>
      <path d="M78 100 q22 14 44 0 M80 116 q20 12 40 0" fill="none" stroke="#e9ecef" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
      <circle cx="100" cy="88" r="4" fill="#e9ecef" opacity="0.9"/>
      <path d="M58 112 C46 110 40 118 42 128" fill="none" stroke="#99e9f2" stroke-width="9" stroke-linecap="round" opacity="0.65"/>
      <path d="M142 112 C154 110 160 118 158 128" fill="none" stroke="#99e9f2" stroke-width="9" stroke-linecap="round" opacity="0.65"/>
      <path d="M100 20 C124 20 138 36 136 56 C135 70 124 80 112 82 L88 82 C76 80 65 70 64 56 C62 36 76 20 100 20 Z" fill="#e9ecef" stroke="#adb5bd" stroke-width="3.5"/>
      <ellipse cx="86" cy="54" rx="9" ry="11" fill="#0b3a42"/>
      <ellipse cx="114" cy="54" rx="9" ry="11" fill="#0b3a42"/>
      <circle cx="86" cy="55" r="4.5" fill="#3bc9db"/>
      <circle cx="114" cy="55" r="4.5" fill="#3bc9db"/>
      <circle cx="86" cy="55" r="8" fill="#3bc9db" opacity="0.25"/>
      <circle cx="114" cy="55" r="8" fill="#3bc9db" opacity="0.25"/>
      <path d="M96 70 L100 76 L104 70" fill="none" stroke="#adb5bd" stroke-width="2.5" stroke-linecap="round"/>
      <polygon points="78,78 82,90 87,78 91,90 96,78 100,90 104,78 108,90 113,78 118,90 122,78" fill="#e9ecef" stroke="#adb5bd" stroke-width="2"/>
      <path d="M56 76 L44 68 M146 74 L158 64" stroke="#3bc9db" stroke-width="3.5" stroke-linecap="round" opacity="0.6"/>
      ${star4(34, 108, 6, "#99e9f2", 0.8)}
      ${star4(168, 120, 6, "#99e9f2", 0.8)}
      <circle cx="46" cy="146" r="3" fill="#66d9e8" opacity="0.5"/>
      <circle cx="160" cy="96" r="3.5" fill="#66d9e8" opacity="0.5"/>
    </svg>`
  },
  {
    id: "aurora-spirit",
    name: "极光羽神",
    rarity: "epic",
    recipe: ["feather", "ice", "lightning"],
    stats: { atk: 70, def: 60, spd: 90, mag: 95 },
    desc: "极光化身的守护精灵，翅膀扫过夜空便留下彩带。",
    hint: "羽、冰、雷交织成的极光。（三材料）",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="as-w" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#51cf66"/><stop offset="0.5" stop-color="#7048e8"/><stop offset="1" stop-color="#f783ac"/>
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="106" rx="80" ry="60" fill="#7048e8" opacity="0.08"/>
      <path d="M92 100 C72 74 44 56 12 52 C20 70 18 88 8 102 C20 112 22 128 14 142 C42 140 70 124 92 112 Z" fill="url(#as-w)" stroke="#7048e8" stroke-width="3.5" opacity="0.95"/>
      <path d="M108 100 C128 74 156 56 188 52 C180 70 182 88 192 102 C180 112 178 128 186 142 C158 140 130 124 108 112 Z" fill="url(#as-w)" stroke="#7048e8" stroke-width="3.5" opacity="0.95"/>
      <path d="M22 70 C52 62 76 78 92 96 M24 122 C52 128 76 116 90 104" fill="none" stroke="#b2f2bb" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
      <path d="M178 70 C148 62 124 78 108 96 M176 122 C148 128 124 116 110 104" fill="none" stroke="#fcc2d7" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
      <path d="M100 130 C96 148 84 160 68 170 M100 130 C102 152 112 166 128 174 M100 132 C100 150 100 162 98 176" fill="none" stroke="url(#as-w)" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="100" cy="110" rx="17" ry="23" fill="#f8f9fa" stroke="#dee2e6" stroke-width="3.5"/>
      <path d="M94 88 C92 78 84 72 76 72 C80 80 86 86 92 90 Z" fill="#51cf66"/>
      <path d="M100 86 C100 74 106 66 114 64 C114 74 110 82 104 88 Z" fill="#7048e8"/>
      <path d="M108 90 C112 82 120 78 128 78 C124 86 118 92 112 94 Z" fill="#f783ac"/>
      <circle cx="100" cy="80" r="15" fill="#f8f9fa" stroke="#dee2e6" stroke-width="3.5"/>
      ${mEye(94, 78, 5, 0.5, 1, 2.5)}
      ${mEye(106, 78, 5, -0.5, 1, 2.5)}
      <path d="M96 88 Q100 91 104 88" fill="none" stroke="#adb5bd" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="100" cy="54" rx="24" ry="6.5" fill="none" stroke="#ffd43b" stroke-width="3.5" opacity="0.9"/>
      ${star4(42, 40, 6, "#b2f2bb", 0.9)}
      ${star4(160, 42, 6, "#fcc2d7", 0.9)}
      ${star4(100, 24, 5, "#fff", 0.9)}
    </svg>`
  },
  {
    id: "kraken",
    name: "深渊海怪",
    rarity: "epic",
    recipe: ["water", "slime", "bone"],
    stats: { atk: 88, def: 80, spd: 55, mag: 62 },
    desc: "深海最古老的恐怖，用触手收藏水手的骨头。",
    hint: "深渊之水吞没毒与骨。（三材料）",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="kk-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#845ef7"/><stop offset="1" stop-color="#5f3dc4"/>
        </linearGradient>
      </defs>
      <path d="M18 168 C38 158 58 176 80 168 C102 160 122 176 144 168 C162 161 176 172 188 166 L188 190 L14 190 Z" fill="#12315e" stroke="#0b2140" stroke-width="3"/>
      <path d="M66 110 C46 122 36 142 42 158 C48 168 60 168 66 158 C58 148 60 132 72 122 Z" fill="#7048e8" stroke="#3b2f78" stroke-width="3.5"/>
      <path d="M134 110 C154 122 164 142 158 158 C152 168 140 168 134 158 C142 148 140 132 128 122 Z" fill="#7048e8" stroke="#3b2f78" stroke-width="3.5"/>
      <path d="M86 122 C80 134 82 148 74 158 C68 166 56 164 52 156" fill="none" stroke="#7048e8" stroke-width="12" stroke-linecap="round"/>
      <g transform="rotate(28 126 148)">
        <rect x="112" y="143" width="30" height="9" rx="4.5" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
        <circle cx="111" cy="141" r="5.5" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
        <circle cx="111" cy="151" r="5.5" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
        <circle cx="143" cy="141" r="5.5" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
        <circle cx="143" cy="151" r="5.5" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
      </g>
      <path d="M126 122 C132 132 132 142 126 150 C120 156 110 154 108 146 C118 146 124 138 122 128 Z" fill="#7048e8" stroke="#3b2f78" stroke-width="3.5"/>
      <circle cx="54" cy="150" r="2.5" fill="#d0bfff"/>
      <circle cx="62" cy="140" r="2.5" fill="#d0bfff"/>
      <circle cx="146" cy="140" r="2.5" fill="#d0bfff"/>
      <path d="M62 96 C62 58 82 40 102 40 C122 40 142 58 142 96 C142 112 128 122 102 122 C76 122 62 112 62 96 Z" fill="url(#kk-b)" stroke="#3b2f78" stroke-width="3.5"/>
      <circle cx="80" cy="60" r="5" fill="#b197fc" opacity="0.7"/>
      <circle cx="122" cy="54" r="3.5" fill="#b197fc" opacity="0.7"/>
      <path d="M80 62 C92 54 112 54 124 62" fill="none" stroke="#3b2f78" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="102" cy="84" r="20" fill="#fff" stroke="#3b2f78" stroke-width="3.5"/>
      <circle cx="102" cy="84" r="10" fill="#ffd43b"/>
      <circle cx="102" cy="84" r="5" fill="#212529"/>
      <circle cx="98" cy="80" r="2" fill="#fff"/>
      <polygon points="92,105 96,112 100,105" fill="#fff"/>
      <polygon points="104,105 108,112 112,105" fill="#fff"/>
      <circle cx="152" cy="118" r="4" fill="#3b2f78" opacity="0.45"/>
      <circle cx="160" cy="100" r="3" fill="#3b2f78" opacity="0.4"/>
      <circle cx="48" cy="112" r="3" fill="#3b2f78" opacity="0.4"/>
    </svg>`
  },
  {
    id: "chaos-progenitor",
    name: "混沌始祖兽",
    rarity: "legend",
    recipe: ["meteor", "amber", "lightning"],
    stats: { atk: 98, def: 92, spd: 90, mag: 99 },
    desc: "传说中万兽的始祖，它的怒吼创造了第一场雷雨。",
    hint: "陨星、琥珀与雷霆的终极共鸣。（三材料）",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cp-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#5c7cfa"/><stop offset="0.5" stop-color="#b197fc"/><stop offset="1" stop-color="#e599f7"/>
        </linearGradient>
        <linearGradient id="cp-h" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#748ffc"/><stop offset="1" stop-color="#5c7cfa"/>
        </linearGradient>
      </defs>
      <circle cx="100" cy="104" r="78" fill="none" stroke="#ffd166" stroke-width="2" stroke-dasharray="7 11" opacity="0.5"/>
      ${star4(100, 26, 9, "#ffd166", 0.95)}
      ${star4(178, 104, 8, "#fff", 0.9)}
      ${star4(100, 182, 8, "#ffd166", 0.9)}
      ${star4(24, 60, 6, "#fff", 0.85)}
      ${star4(176, 52, 6, "#ffd166", 0.85)}
      ${mShadow(100, 176, 56, 8)}
      <path d="M64 158 C54 122 70 90 102 88 C134 90 150 122 140 158 C116 166 88 166 64 158 Z" fill="url(#cp-b)" stroke="#2b1e66" stroke-width="3.5"/>
      <circle cx="86" cy="118" r="2" fill="#fff" opacity="0.8"/>
      <circle cx="106" cy="132" r="2.5" fill="#fff" opacity="0.7"/>
      <circle cx="122" cy="112" r="2" fill="#fff" opacity="0.8"/>
      ${star4(96, 146, 7, "#fff", 0.85)}
      <path d="M140 138 C160 130 168 114 164 96" fill="none" stroke="#2b1e66" stroke-width="13" stroke-linecap="round"/>
      <path d="M140 138 C160 130 168 114 164 96" fill="none" stroke="url(#cp-b)" stroke-width="8" stroke-linecap="round"/>
      ${star4(164, 92, 10, "#ffd166", 1)}
      ${star4(158, 82, 5, "#fff", 0.9)}
      <rect x="70" y="152" width="15" height="22" rx="6" fill="#5c7cfa" stroke="#2b1e66" stroke-width="3"/>
      <rect x="98" y="154" width="15" height="22" rx="6" fill="#5c7cfa" stroke="#2b1e66" stroke-width="3"/>
      <rect x="120" y="152" width="15" height="22" rx="6" fill="#5c7cfa" stroke="#2b1e66" stroke-width="3"/>
      <polygon points="70,172 77,182 84,172" fill="#ffd166"/>
      <polygon points="120,172 127,182 134,172" fill="#ffd166"/>
      <polygon points="86,52 80,32 96,46" fill="#ffd166"/>
      <polygon points="100,48 100,26 112,44" fill="#845ef7"/>
      <polygon points="112,52 120,34 122,52" fill="#ffd166"/>
      <polygon points="76,60 62,48 74,44" fill="#845ef7"/>
      <polygon points="124,60 138,48 126,44" fill="#845ef7"/>
      <polygon points="72,74 56,68 68,60" fill="#ffd166"/>
      <polygon points="128,74 144,68 132,60" fill="#ffd166"/>
      <path d="M78 64 C70 50 70 38 78 28 C84 38 87 50 85 60 Z" fill="#ffd166" stroke="#b8860b" stroke-width="2.5"/>
      <path d="M122 64 C130 50 130 38 122 28 C116 38 113 50 115 60 Z" fill="#ffd166" stroke="#b8860b" stroke-width="2.5"/>
      <circle cx="100" cy="88" r="30" fill="url(#cp-h)" stroke="#2b1e66" stroke-width="3.5"/>
      <circle cx="88" cy="86" r="7.5" fill="#fff"/>
      <circle cx="88" cy="86" r="4.5" fill="#ffd166"/>
      <circle cx="88" cy="86" r="9.5" fill="#ffd166" opacity="0.25"/>
      <circle cx="112" cy="86" r="7.5" fill="#fff"/>
      <circle cx="112" cy="86" r="4.5" fill="#ffd166"/>
      <circle cx="112" cy="86" r="9.5" fill="#ffd166" opacity="0.25"/>
      <circle cx="88" cy="88" r="1.8" fill="#4a2800"/>
      <circle cx="112" cy="88" r="1.8" fill="#4a2800"/>
      <path d="M80 76 L95 79 M120 76 L105 79" stroke="#2b1e66" stroke-width="3" stroke-linecap="round"/>
      <path d="M94 102 Q100 106 106 102" fill="none" stroke="#2b1e66" stroke-width="3" stroke-linecap="round"/>
      <polygon points="96,104 100,110 104,104" fill="#fff"/>
    </svg>`
  },
  {
    id: "frost-god-dragon",
    name: "永冻古神龙",
    rarity: "legend",
    recipe: ["ice", "water", "tooth"],
    stats: { atk: 96, def: 95, spd: 70, mag: 90 },
    desc: "永冬之地的古神，呼吸之间冰川生长千年。",
    hint: "冰川、深渊与利牙的远古契约。（三材料）",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fg-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#a5d8ff"/><stop offset="1" stop-color="#4dabf7"/>
        </linearGradient>
        <linearGradient id="fg-w" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d0ebff"/><stop offset="1" stop-color="#74c0fc"/>
        </linearGradient>
      </defs>
      ${mShadow(102, 180, 60, 9)}
      <polygon points="86,90 44,36 50,76 14,52 34,96 78,108" fill="url(#fg-w)" stroke="#1c5d99" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M52 44 L58 90 M40 56 L48 92" stroke="#e7f5ff" stroke-width="2" opacity="0.8"/>
      <path d="M56 138 C36 136 24 124 22 106" fill="none" stroke="#1c5d99" stroke-width="15" stroke-linecap="round"/>
      <path d="M56 138 C36 136 24 124 22 106" fill="none" stroke="url(#fg-b)" stroke-width="10" stroke-linecap="round"/>
      <polygon points="22,88 34,104 22,120 10,104" fill="#d0ebff" stroke="#1c5d99" stroke-width="3"/>
      <path d="M22 92 L22 116 M14 104 L30 104" stroke="#74c0fc" stroke-width="2"/>
      <ellipse cx="100" cy="132" rx="38" ry="32" fill="url(#fg-b)" stroke="#1c5d99" stroke-width="3.5"/>
      <path d="M84 146 q8 8 16 0 q8 8 16 0" fill="none" stroke="#d0ebff" stroke-width="4" stroke-linecap="round"/>
      <path d="M76 118 C64 106 60 88 66 72" fill="none" stroke="#1c5d99" stroke-width="22" stroke-linecap="round"/>
      <path d="M76 118 C64 106 60 88 66 72" fill="none" stroke="url(#fg-b)" stroke-width="16" stroke-linecap="round"/>
      <path d="M66 72 C58 60 44 56 34 62 C28 67 28 75 34 79 C44 85 58 83 66 76 Z" fill="#74c0fc" stroke="#1c5d99" stroke-width="3.5"/>
      <polygon points="58,56 52,38 62,52" fill="#d0ebff" stroke="#1c5d99" stroke-width="2.5"/>
      <polygon points="66,52 64,32 74,50" fill="#d0ebff" stroke="#1c5d99" stroke-width="2.5"/>
      <polygon points="74,54 78,36 84,54" fill="#d0ebff" stroke="#1c5d99" stroke-width="2.5"/>
      ${mEye(52, 68, 6, 1, 1, 3)}
      <polygon points="30,78 34,85 38,78" fill="#fff"/>
      <rect x="82" y="158" width="17" height="24" rx="7" fill="#74c0fc" stroke="#1c5d99" stroke-width="3.5"/>
      <rect x="112" y="158" width="17" height="24" rx="7" fill="#74c0fc" stroke="#1c5d99" stroke-width="3.5"/>
      <polygon points="82,180 90,190 98,180" fill="#d0ebff"/>
      <polygon points="112,180 120,190 128,180" fill="#d0ebff"/>
      <circle cx="16" cy="72" r="3" fill="#fff" opacity="0.85"/>
      <circle cx="10" cy="84" r="2.2" fill="#fff" opacity="0.7"/>
      <circle cx="22" cy="88" r="2.5" fill="#fff" opacity="0.8"/>
      ${star4(18, 60, 5, "#fff", 0.9)}
      ${star4(160, 60, 6, "#e7f5ff", 0.9)}
      ${star4(148, 110, 5, "#fff", 0.85)}
    </svg>`
  },
  {
    id: "butterfly-trike",
    name: "蝶甲三角龙",
    rarity: "rare",
    recipe: ["butterfly-wing", "bone"],
    stats: { atk: 62, def: 90, spd: 42, mag: 48 },
    desc: "头盾如彩绘玻璃般绚烂，迁徙时整个蝶群都会跟着它。",
    hint: "蝶翼落在远古的头骨上。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bt-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b2f2bb"/><stop offset="1" stop-color="#69db7c"/>
        </linearGradient>
        <linearGradient id="bt-f" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fcc2d7"/><stop offset="1" stop-color="#e599f7"/>
        </linearGradient>
      </defs>
      ${mShadow(100, 176, 58, 9)}
      <path d="M146 128 C168 126 182 118 188 106 L176 102 C170 112 158 118 144 120 Z" fill="#69db7c" stroke="#2f7a3f" stroke-width="3.5"/>
      <path d="M66 100 C34 72 30 38 58 40 C78 42 88 62 88 82 C90 62 102 46 122 50 C146 56 140 88 110 100 C94 106 78 106 66 100 Z" fill="url(#bt-f)" stroke="#c2255c" stroke-width="3.5"/>
      <path d="M74 92 C64 76 60 58 62 48 M108 96 C120 84 128 70 126 58" fill="none" stroke="#fff" stroke-width="2" opacity="0.6" stroke-linecap="round"/>
      <circle cx="56" cy="54" r="5" fill="#fff" opacity="0.8"/>
      <circle cx="122" cy="62" r="4" fill="#fff" opacity="0.8"/>
      <circle cx="76" cy="72" r="3" fill="#fff" opacity="0.7"/>
      <ellipse cx="104" cy="132" rx="46" ry="34" fill="url(#bt-b)" stroke="#2f7a3f" stroke-width="3.5"/>
      <ellipse cx="96" cy="142" rx="26" ry="16" fill="#d3f9d8" opacity="0.9"/>
      <path d="M64 100 C50 98 40 104 38 114 C37 122 44 128 54 128 L70 126 C78 122 80 110 74 104 Z" fill="#69db7c" stroke="#2f7a3f" stroke-width="3.5"/>
      <path d="M38 114 C28 114 24 118 26 123 C30 128 40 126 46 122 Z" fill="#d3f9d8" stroke="#2f7a3f" stroke-width="3"/>
      <path d="M58 100 C52 88 52 76 58 66" fill="none" stroke="#b9a377" stroke-width="9" stroke-linecap="round"/>
      <path d="M58 100 C52 88 52 76 58 66" fill="none" stroke="#f1e4c8" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M72 100 C70 88 72 78 78 70" fill="none" stroke="#b9a377" stroke-width="9" stroke-linecap="round"/>
      <path d="M72 100 C70 88 72 78 78 70" fill="none" stroke="#f1e4c8" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M48 112 L43 102 L54 110 Z" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
      ${mEye(60, 112, 6, 1, 1, 3)}
      <rect x="68" y="152" width="15" height="22" rx="6" fill="#69db7c" stroke="#2f7a3f" stroke-width="3"/>
      <rect x="96" y="154" width="15" height="22" rx="6" fill="#69db7c" stroke="#2f7a3f" stroke-width="3"/>
      <rect x="120" y="154" width="15" height="22" rx="6" fill="#69db7c" stroke="#2f7a3f" stroke-width="3"/>
      <rect x="136" y="150" width="15" height="22" rx="6" fill="#69db7c" stroke="#2f7a3f" stroke-width="3"/>
      ${star4(34, 30, 6, "#e599f7", 0.9)}
      ${star4(150, 44, 5, "#fcc2d7", 0.9)}
    </svg>`
  },
  {
    id: "glow-shroom-fairy",
    name: "荧光菇蝶兽",
    rarity: "rare",
    recipe: ["moth-dust", "mushroom"],
    stats: { atk: 40, def: 60, spd: 78, mag: 90 },
    desc: "蘑菇帽下藏着蝶之精灵，夜里会撒下发光的孢子。",
    hint: "夜光孢子遇上蝶之磷粉。",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gs-w" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d0bfff"/><stop offset="1" stop-color="#9775fa"/>
        </linearGradient>
        <linearGradient id="gs-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#faa2c1"/><stop offset="1" stop-color="#e64980"/>
        </linearGradient>
      </defs>
      ${mShadow(100, 178, 52, 9)}
      <path d="M72 96 C48 72 24 78 26 98 C28 114 52 120 72 110 Z" fill="url(#gs-w)" stroke="#6741d9" stroke-width="3.5"/>
      <path d="M74 114 C56 116 44 132 52 146 C60 156 78 148 80 128 Z" fill="url(#gs-w)" opacity="0.9" stroke="#6741d9" stroke-width="3.5"/>
      <path d="M128 96 C152 72 176 78 174 98 C172 114 148 120 128 110 Z" fill="url(#gs-w)" stroke="#6741d9" stroke-width="3.5"/>
      <path d="M126 114 C144 116 156 132 148 146 C140 156 122 148 120 128 Z" fill="url(#gs-w)" opacity="0.9" stroke="#6741d9" stroke-width="3.5"/>
      <circle cx="42" cy="96" r="5" fill="#e599f7"/>
      <circle cx="60" cy="134" r="4" fill="#66d9e8" opacity="0.9"/>
      <circle cx="158" cy="96" r="5" fill="#e599f7"/>
      <circle cx="140" cy="134" r="4" fill="#66d9e8" opacity="0.9"/>
      <ellipse cx="100" cy="136" rx="32" ry="28" fill="#f4e3c1" stroke="#c9a86d" stroke-width="3.5"/>
      <ellipse cx="100" cy="146" rx="18" ry="11" fill="#fce9c8"/>
      <path d="M62 96 C64 64 100 54 124 64 C140 72 142 88 138 96 C112 104 88 104 62 96 Z" fill="url(#gs-cap)" stroke="#a61e4d" stroke-width="3.5"/>
      <circle cx="78" cy="78" r="5" fill="#fff" opacity="0.85"/>
      <circle cx="102" cy="68" r="4" fill="#fff" opacity="0.85"/>
      <circle cx="122" cy="82" r="3.5" fill="#fff" opacity="0.85"/>
      ${mEye(88, 120, 8, 1, 2, 4)}
      ${mEye(112, 120, 8, 1, 2, 4)}
      <circle cx="74" cy="134" r="5.5" fill="#faa2c1" opacity="0.55"/>
      <circle cx="126" cy="134" r="5.5" fill="#faa2c1" opacity="0.55"/>
      <path d="M92 136 Q100 143 108 136" fill="none" stroke="#8a6d1a" stroke-width="3" stroke-linecap="round"/>
      <path d="M70 138 C62 142 60 150 64 156" fill="none" stroke="#c9a86d" stroke-width="9" stroke-linecap="round"/>
      <path d="M70 138 C62 142 60 150 64 156" fill="none" stroke="#f4e3c1" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M130 138 C138 142 140 150 136 156" fill="none" stroke="#c9a86d" stroke-width="9" stroke-linecap="round"/>
      <path d="M130 138 C138 142 140 150 136 156" fill="none" stroke="#f4e3c1" stroke-width="5.5" stroke-linecap="round"/>
      <ellipse cx="84" cy="164" rx="10" ry="6" fill="#f4e3c1" stroke="#c9a86d" stroke-width="3"/>
      <ellipse cx="116" cy="164" rx="10" ry="6" fill="#f4e3c1" stroke="#c9a86d" stroke-width="3"/>
      <circle cx="58" cy="50" r="2.5" fill="#faa2c1" opacity="0.85"/>
      <circle cx="142" cy="42" r="2" fill="#66d9e8" opacity="0.85"/>
      <circle cx="152" cy="64" r="1.8" fill="#faa2c1" opacity="0.8"/>
      <circle cx="46" cy="70" r="1.8" fill="#66d9e8" opacity="0.8"/>
      ${star4(152, 34, 6, "#ffd166", 0.9)}
    </svg>`
  },
  {
    id: "dream-sovereign",
    name: "永梦蝶神",
    rarity: "epic",
    recipe: ["butterfly-wing", "moth-dust", "feather"],
    stats: { atk: 66, def: 62, spd: 92, mag: 97 },
    desc: "掌管梦境的古老蝶神，鳞粉飘过之处，巨兽们会做香甜的梦。",
    hint: "双翼、鳞粉与风的梦境之歌。（三材料）",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ds-w" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#fcc2d7"/><stop offset="0.55" stop-color="#e599f7"/><stop offset="1" stop-color="#9775fa"/>
        </linearGradient>
        <linearGradient id="ds-wl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d0bfff"/><stop offset="1" stop-color="#5f3dc4"/>
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="110" rx="88" ry="66" fill="#e599f7" opacity="0.07"/>
      <ellipse cx="100" cy="110" rx="60" ry="46" fill="#e599f7" opacity="0.07"/>
      <path d="M90 90 C64 40 18 30 10 58 C4 84 42 108 88 106 Z" fill="url(#ds-w)" stroke="#7048e8" stroke-width="3.5"/>
      <path d="M110 90 C136 40 182 30 190 58 C196 84 158 108 112 106 Z" fill="url(#ds-w)" stroke="#7048e8" stroke-width="3.5"/>
      <path d="M90 110 C60 116 36 140 44 164 C52 182 82 170 94 138 Z" fill="url(#ds-wl)" stroke="#5f3dc4" stroke-width="3.5"/>
      <path d="M110 110 C140 116 164 140 156 164 C148 182 118 170 106 138 Z" fill="url(#ds-wl)" stroke="#5f3dc4" stroke-width="3.5"/>
      <path d="M66 158 C58 172 58 184 64 194" fill="none" stroke="url(#ds-wl)" stroke-width="5" stroke-linecap="round"/>
      <path d="M134 158 C142 172 142 184 136 194" fill="none" stroke="url(#ds-wl)" stroke-width="5" stroke-linecap="round"/>
      <circle cx="40" cy="66" r="11" fill="#e7f5ff"/>
      <circle cx="40" cy="66" r="11" fill="none" stroke="#ffd43b" stroke-width="1.5" opacity="0.8"/>
      <circle cx="40" cy="66" r="7" fill="#66d9e8"/>
      <circle cx="40" cy="66" r="3" fill="#212529"/>
      <circle cx="160" cy="66" r="11" fill="#e7f5ff"/>
      <circle cx="160" cy="66" r="11" fill="none" stroke="#ffd43b" stroke-width="1.5" opacity="0.8"/>
      <circle cx="160" cy="66" r="7" fill="#66d9e8"/>
      <circle cx="160" cy="66" r="3" fill="#212529"/>
      <circle cx="64" cy="148" r="6" fill="#66d9e8" opacity="0.85"/>
      <circle cx="136" cy="148" r="6" fill="#66d9e8" opacity="0.85"/>
      <path d="M72 92 C62 86 54 88 50 94 M128 92 C138 86 146 88 150 94" fill="none" stroke="#fff" stroke-width="2" opacity="0.5" stroke-linecap="round"/>
      <ellipse cx="100" cy="120" rx="12" ry="30" fill="#5f3dc4" stroke="#3b2f78" stroke-width="3.5"/>
      <path d="M92 112 Q100 116 108 112 M92 126 Q100 130 108 126" fill="none" stroke="#3b2f78" stroke-width="2" stroke-linecap="round"/>
      <circle cx="100" cy="84" r="13" fill="#5f3dc4" stroke="#3b2f78" stroke-width="3.5"/>
      ${mEye(95, 84, 4.5, 0, 0.5, 2.2)}
      ${mEye(105, 84, 4.5, 0, 0.5, 2.2)}
      <path d="M94 72 C88 62 82 58 76 56 M106 72 C112 62 118 58 124 56" fill="none" stroke="#3b2f78" stroke-width="3" stroke-linecap="round"/>
      ${star4(76, 54, 6, "#ffd43b", 1)}
      ${star4(124, 54, 6, "#ffd43b", 1)}
      <polygon points="90,64 94,53 100,61 106,53 110,64" fill="#ffd43b" stroke="#b8860b" stroke-width="2"/>
      <circle cx="100" cy="158" r="2.5" fill="#e599f7" opacity="0.85"/>
      <circle cx="92" cy="172" r="2" fill="#66d9e8" opacity="0.8"/>
      <circle cx="108" cy="176" r="1.8" fill="#e599f7" opacity="0.8"/>
      <circle cx="96" cy="190" r="1.5" fill="#66d9e8" opacity="0.7"/>
      ${star4(28, 24, 6, "#fcc2d7", 0.9)}
      ${star4(172, 24, 6, "#fcc2d7", 0.9)}
    </svg>`
  },
  {
    id: "star-holy-dragon",
    name: "星辉圣龙",
    rarity: "legend",
    recipe: ["star-core", "feather", "ice"],
    stats: { atk: 94, def: 90, spd: 85, mag: 97 },
    desc: "由星辰之核孕育的圣龙，翅膀掠过夜空便有流星坠落。",
    hint: "星核、羽翼与寒冰的圣约。（需稀有材料）",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shd-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff3bf"/><stop offset="1" stop-color="#fcc419"/>
        </linearGradient>
        <linearGradient id="shd-w" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#a5d8ff"/>
        </linearGradient>
      </defs>
      ${mShadow(102, 180, 58, 9)}
      <ellipse cx="100" cy="110" rx="80" ry="60" fill="#ffd43b" opacity="0.08"/>
      <path d="M56 138 C36 136 24 124 22 106" fill="none" stroke="#b8860b" stroke-width="14" stroke-linecap="round"/>
      <path d="M56 138 C36 136 24 124 22 106" fill="none" stroke="url(#shd-b)" stroke-width="9" stroke-linecap="round"/>
      ${star4(22, 102, 11, "#ffd43b")}
      <polygon points="116,98 146,46 156,80 180,62 166,104 130,118" fill="url(#shd-w)" stroke="#74c0fc" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="84,98 54,46 44,80 20,62 34,104 70,118" fill="url(#shd-w)" stroke="#74c0fc" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M146 50 L152 98 M44 50 L48 98" stroke="#d0ebff" stroke-width="2" opacity="0.8"/>
      <ellipse cx="100" cy="130" rx="36" ry="31" fill="url(#shd-b)" stroke="#b8860b" stroke-width="3.5"/>
      <path d="M82 146 q9 8 18 0 q9 8 18 0" fill="none" stroke="#fff3bf" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M76 116 C64 104 60 88 66 72" fill="none" stroke="#b8860b" stroke-width="22" stroke-linecap="round"/>
      <path d="M76 116 C64 104 60 88 66 72" fill="none" stroke="url(#shd-b)" stroke-width="16" stroke-linecap="round"/>
      <path d="M66 72 C58 60 44 56 34 62 C28 67 28 75 34 79 C44 85 58 83 66 76 Z" fill="#fff3bf" stroke="#b8860b" stroke-width="3.5"/>
      ${star4(50, 42, 13, "#ffd43b")}
      ${star4(50, 42, 6, "#fff7d6")}
      ${mEye(52, 68, 6, 1, 1, 3)}
      <polygon points="30,78 34,85 38,78" fill="#fff"/>
      <rect x="80" y="158" width="17" height="24" rx="7" fill="url(#shd-b)" stroke="#b8860b" stroke-width="3.5"/>
      <rect x="110" y="158" width="17" height="24" rx="7" fill="url(#shd-b)" stroke="#b8860b" stroke-width="3.5"/>
      <polygon points="80,180 88,190 96,180" fill="#ffd43b"/>
      <polygon points="110,180 118,190 126,180" fill="#ffd43b"/>
      ${star4(92, 122, 8, "#fff7d6", 0.95)}
      ${star4(112, 136, 6, "#ffd43b", 0.9)}
      ${star4(158, 30, 6, "#fff", 0.9)}
      ${star4(34, 22, 5, "#ffd43b", 0.9)}
    </svg>`
  },
  {
    id: "blood-moon-wolf",
    name: "血月魔狼",
    rarity: "epic",
    recipe: ["dragon-blood", "tooth", "fern"],
    stats: { atk: 90, def: 72, spd: 93, mag: 60 },
    desc: "血月之夜嚎叫的魔狼，它的吼声能让整片蕨类林俯首。",
    hint: "龙血浸染的利牙在蕨林中苏醒。（需稀有材料）",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bmw-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e36161"/><stop offset="1" stop-color="#9c2a2a"/>
        </linearGradient>
      </defs>
      ${mShadow(100, 182, 58, 9)}
      <circle cx="146" cy="56" r="36" fill="#ff8787" opacity="0.8"/>
      <circle cx="146" cy="56" r="36" fill="none" stroke="#e03131" stroke-width="3"/>
      <circle cx="134" cy="44" r="5" fill="#fa8f8f" opacity="0.7"/>
      <circle cx="156" cy="66" r="3.5" fill="#fa8f8f" opacity="0.7"/>
      <path d="M150 128 C160 130 170 124 174 112 C176 118 174 126 168 132 Z" fill="#9c2a2a" stroke="#7a1f1f" stroke-width="3"/>
      <path d="M56 150 C52 114 74 90 108 90 C138 90 156 112 152 144 C128 154 84 154 56 150 Z" fill="url(#bmw-b)" stroke="#7a1f1f" stroke-width="3.5"/>
      <polygon points="70,96 78,78 88,94" fill="#862e2e" stroke="#7a1f1f" stroke-width="3"/>
      <polygon points="94,92 102,74 112,90" fill="#862e2e" stroke="#7a1f1f" stroke-width="3"/>
      <polygon points="118,92 128,76 136,94" fill="#862e2e" stroke="#7a1f1f" stroke-width="3"/>
      <ellipse cx="96" cy="134" rx="26" ry="18" fill="#b64545" opacity="0.9"/>
      <path d="M58 148 C44 140 36 128 38 116 C30 120 26 130 30 140 C36 152 48 156 58 154 Z" fill="#9c2a2a" stroke="#7a1f1f" stroke-width="3.5"/>
      <path d="M60 118 C50 112 38 110 28 114 L22 106 C30 100 44 98 56 104 Z" fill="#e36161" stroke="#7a1f1f" stroke-width="3.5"/>
      <path d="M24 108 C16 104 10 106 8 112 C12 118 20 118 26 114 Z" fill="#e36161" stroke="#7a1f1f" stroke-width="3"/>
      <polygon points="10,110 13,116 16,110" fill="#fff"/>
      <path d="M46 104 C42 96 44 88 50 84 L54 92 C50 96 48 100 48 106 Z" fill="#9c2a2a" stroke="#7a1f1f" stroke-width="3"/>
      <circle cx="52" cy="112" r="5" fill="#ffd43b"/>
      <circle cx="52" cy="112" r="2.5" fill="#7a1f1f"/>
      <circle cx="52" cy="112" r="8" fill="#ffd43b" opacity="0.25"/>
      <rect x="66" y="148" width="16" height="26" rx="7" fill="#9c2a2a" stroke="#7a1f1f" stroke-width="3.5"/>
      <rect x="92" y="150" width="16" height="26" rx="7" fill="#9c2a2a" stroke="#7a1f1f" stroke-width="3.5"/>
      <rect x="118" y="150" width="16" height="26" rx="7" fill="#9c2a2a" stroke="#7a1f1f" stroke-width="3.5"/>
      <polygon points="66,172 74,182 82,172" fill="#fff"/>
      <polygon points="118,172 126,182 134,172" fill="#fff"/>
      <polygon points="96,128 106,140 96,152 86,140" fill="#ff6b6b" stroke="#c92a2a" stroke-width="3"/>
      <path d="M30 160 Q22 158 18 152" fill="none" stroke="#2f7a3f" stroke-width="3" stroke-linecap="round"/>
      <path d="M170 156 Q178 154 182 148" fill="none" stroke="#2f7a3f" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "moon-dream-tapir",
    name: "月影梦貘",
    rarity: "epic",
    recipe: ["moon-shard", "moth-dust", "water"],
    stats: { atk: 60, def: 70, spd: 65, mag: 95 },
    desc: "以噩梦为食的月之精灵，打盹的巨兽都会梦见温柔的潮汐。",
    hint: "月光、鳞粉与深水调和的安眠曲。（需稀有材料）",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mdt-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#91a7ff"/><stop offset="1" stop-color="#5c7cfa"/>
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="176" rx="62" ry="12" fill="#4dabf7" opacity="0.35"/>
      <ellipse cx="100" cy="96" rx="66" ry="52" fill="#748ffc" opacity="0.12"/>
      <path d="M58 158 C50 118 68 84 104 82 C138 84 154 116 146 158 C118 166 86 166 58 158 Z" fill="url(#mdt-b)" stroke="#3b5bdb" stroke-width="3.5"/>
      <circle cx="72" cy="84" r="26" fill="url(#mdt-b)" stroke="#3b5bdb" stroke-width="3.5"/>
      <path d="M52 86 C40 92 36 102 40 112 C46 120 56 120 62 114 C56 106 52 96 52 86 Z" fill="url(#mdt-b)" stroke="#3b5bdb" stroke-width="3.5"/>
      <path d="M38 108 q-6 6 -2 12 q6 -2 6 -8" fill="#5c7cfa" stroke="#3b5bdb" stroke-width="2.5"/>
      <path d="M58 72 C60 62 70 58 76 64" fill="#3b5bdb" opacity="0.5"/>
      <path d="M72 66 A16 16 0 1 0 72 86 A12 12 0 0 1 72 66 Z" fill="#edf2ff" stroke="#91a7ff" stroke-width="2.5"/>
      <path d="M58 92 Q64 98 70 92" fill="none" stroke="#3b5bdb" stroke-width="3" stroke-linecap="round"/>
      <path d="M64 78 Q68 74 72 78" fill="none" stroke="#3b5bdb" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="58" cy="102" r="3" fill="#3b5bdb"/>
      <ellipse cx="104" cy="128" rx="34" ry="24" fill="#a5b4fc" opacity="0.55"/>
      <rect x="70" y="152" width="17" height="24" rx="7" fill="#5c7cfa" stroke="#3b5bdb" stroke-width="3.5"/>
      <rect x="120" y="152" width="17" height="24" rx="7" fill="#5c7cfa" stroke="#3b5bdb" stroke-width="3.5"/>
      <ellipse cx="152" cy="148" rx="7" ry="5" fill="#5c7cfa" stroke="#3b5bdb" stroke-width="3"/>
      <circle cx="118" cy="64" r="7" fill="#e5dbff" opacity="0.8"/>
      ${star4(118, 64, 5, "#9775fa")}
      <circle cx="136" cy="46" r="5" fill="#e5dbff" opacity="0.7"/>
      ${star4(136, 46, 4, "#9775fa", 0.9)}
      <circle cx="126" cy="28" r="3.5" fill="#e5dbff" opacity="0.6"/>
      <path d="M44 46 q4 -6 10 -4" fill="none" stroke="#91a7ff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
    </svg>`
  },
  {
    id: "ember-phoenix",
    name: "烬灭凤凰",
    rarity: "legend",
    recipe: ["chaos-ember", "feather", "lava"],
    stats: { atk: 96, def: 75, spd: 95, mag: 85 },
    desc: "从混沌余烬中重生的凤凰，燃烧的是熄灭已久的星火。",
    hint: "余烬、羽与熔岩的涅槃。（需稀有材料）",
    svg: () => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="eph-f" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7048e8"/><stop offset="1" stop-color="#241b47"/>
        </linearGradient>
      </defs>
      ${mShadow(100, 178, 54, 9)}
      <ellipse cx="100" cy="104" rx="82" ry="62" fill="#5f3dc4" opacity="0.08"/>
      <path d="M92 96 C66 70 34 62 10 66 C20 80 18 96 8 108 C36 116 66 114 90 108 Z" fill="#241b47" stroke="#1a1338" stroke-width="3"/>
      <path d="M108 96 C134 70 166 62 190 66 C180 80 182 96 192 108 C164 116 134 114 110 108 Z" fill="#241b47" stroke="#1a1338" stroke-width="3"/>
      <path d="M92 98 C72 80 50 74 30 76 C38 86 36 98 30 106 C52 112 74 110 90 106 Z" fill="url(#eph-f)" stroke="#241b47" stroke-width="3"/>
      <path d="M108 98 C128 80 150 74 170 76 C162 86 164 98 170 106 C148 112 126 110 110 106 Z" fill="url(#eph-f)" stroke="#241b47" stroke-width="3"/>
      <path d="M36 80 L44 92 M60 80 L64 94 M152 80 L144 92 M132 82 L128 96" stroke="#ff922b" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M100 128 C88 146 80 164 82 186 M100 128 C102 150 110 166 120 180 M100 130 C98 152 92 168 84 182" fill="none" stroke="#241b47" stroke-width="7" stroke-linecap="round"/>
      <path d="M100 128 C88 146 80 164 82 186 M100 128 C102 150 110 166 120 180" fill="none" stroke="url(#eph-f)" stroke-width="4" stroke-linecap="round"/>
      <path d="M96 132 L92 150 M104 134 L108 154" stroke="#ff922b" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="100" cy="112" rx="17" ry="24" fill="#3b2f78" stroke="#241b47" stroke-width="3.5"/>
      <circle cx="100" cy="82" r="15" fill="#3b2f78" stroke="#241b47" stroke-width="3.5"/>
      <path d="M100 68 C102 54 112 46 124 46 C120 56 112 63 104 66 Z" fill="url(#eph-f)" stroke="#241b47" stroke-width="3"/>
      <path d="M94 66 C90 56 82 50 74 50 C78 60 86 65 94 68 Z" fill="#7048e8" stroke="#241b47" stroke-width="3"/>
      <polygon points="100,84 86,90 100,96 114,90" fill="#ffd43b" stroke="#b8860b" stroke-width="2.5"/>
      ${mEye(93, 78, 5, 1, 1, 2.5, "#ffd43b")}
      ${mEye(107, 78, 5, -1, 1, 2.5, "#ffd43b")}
      <circle cx="100" cy="112" r="9" fill="#ff922b"/>
      <circle cx="100" cy="112" r="4" fill="#ffd8a8"/>
      <path d="M90 110 L84 104 M110 110 L116 104 M100 122 L100 128" stroke="#ff922b" stroke-width="2" stroke-linecap="round"/>
      ${star4(30, 44, 6, "#ff922b", 0.9)}
      ${star4(170, 44, 6, "#b197fc", 0.9)}
      ${star4(150, 22, 5, "#ff922b", 0.85)}
    </svg>`
  }
];

const MONSTER_MAP = {};
MONSTERS.forEach(m => { MONSTER_MAP[m.id] = m; });

const RECIPE_MAP = {};
MONSTERS.forEach(m => {
  if (m.recipe.length) RECIPE_MAP[[...m.recipe].sort().join("+")] = m.id;
});

function brewMonster(potIds) {
  const key = [...potIds].sort().join("+");
  return MONSTER_MAP[RECIPE_MAP[key] || "mud-blob"];
}
