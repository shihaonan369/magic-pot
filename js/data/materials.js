const MATERIALS = [
  {
    id: "tooth",
    name: "恐龙牙齿",
    color: "#f5ead0",
    desc: "一只闪着寒光的远古利牙，拿的时候小心手。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 10 C16 32 22 46 32 56 C42 46 48 32 45 10 C37 17 27 17 19 10 Z" fill="#fdf6e3" stroke="#c9b98f" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M25 16 C24 28 27 38 32 46" fill="none" stroke="#e8dcc0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M18 9 C24 4 40 4 46 9 C46 13 44 16 42 18 C36 15 28 15 22 18 C20 16 18 13 18 9 Z" fill="#e06c75" stroke="#b0454f" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M36 24 L40 29 M30 34 L34 39" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
    </svg>`
  },
  {
    id: "lava",
    name: "火山岩浆",
    color: "#ff7a3c",
    desc: "还冒着泡的火山岩浆，装在结实的咒语罐里。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 36 Q9 20 25 14 Q41 6 52 20 Q60 31 50 45 Q41 57 25 52 Q11 49 12 36 Z" fill="#433d52" stroke="#2b2735" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M20 40 L28 31 L26 23 M35 45 L39 34 L46 28 M24 47 L30 41" fill="none" stroke="#ff7a3c" stroke-width="3" stroke-linecap="round"/>
      <path d="M21 40 L28 32 M36 44 L40 35" fill="none" stroke="#ffd166" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="40" cy="47" r="3.5" fill="#ff7a3c"/>
      <circle cx="18" cy="28" r="2.5" fill="#ffd166" opacity="0.85"/>
    </svg>`
  },
  {
    id: "fern",
    name: "原始蕨类",
    color: "#55b06a",
    desc: "一亿年前的蕨类，叶子到现在还会轻轻摇动。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 58 C32 44 30 30 33 12" fill="none" stroke="#3e8e5a" stroke-width="3" stroke-linecap="round"/>
      <path d="M32 48 Q21 46 16 37 Q26 36 32 43 Z" fill="#55b06a"/>
      <path d="M32 38 Q42 36 48 27 Q38 26 32 33 Z" fill="#6cc27a"/>
      <path d="M32 30 Q22 27 18 19 Q27 19 32 25 Z" fill="#6cc27a"/>
      <path d="M32 22 Q41 19 45 11 Q37 12 32 17 Z" fill="#7ed48d"/>
      <circle cx="33" cy="11" r="2.5" fill="#8fef9f"/>
      <path d="M25 55 Q18 53 15 48" fill="none" stroke="#3e8e5a" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "amber",
    name: "琥珀化石",
    color: "#ffb020",
    desc: "封印着小虫的琥珀，据说藏着远古的基因。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="mat-amber-g" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stop-color="#ffe08a"/>
          <stop offset="0.55" stop-color="#ffb020"/>
          <stop offset="1" stop-color="#d97706"/>
        </radialGradient>
      </defs>
      <circle cx="32" cy="33" r="21" fill="url(#mat-amber-g)" stroke="#a85b06" stroke-width="2.5"/>
      <ellipse cx="25" cy="24" rx="7" ry="4" fill="#ffffff" opacity="0.4" transform="rotate(-30 25 24)"/>
      <g transform="rotate(15 33 36)">
        <ellipse cx="33" cy="38" rx="4" ry="6.5" fill="#7a4f26"/>
        <circle cx="33" cy="30" r="2.6" fill="#573617"/>
        <path d="M30 34 L25 31 M30 37 L25 38 M36 34 L41 31 M36 37 L41 38" stroke="#573617" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M29.5 40 Q33 42 36.5 40" fill="none" stroke="#573617" stroke-width="1.2"/>
      </g>
      <path d="M45 44 L49 48" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
    </svg>`
  },
  {
    id: "lightning",
    name: "雷电精华",
    color: "#ffd93c",
    desc: "装在瓶子里的雷暴，偶尔会噼啪作响。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="36,4 16,34 27,34 21,60 48,26 35,26" fill="#ffd93c" stroke="#e8891a" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="34,14 26,30 32,30 29,44 40,27 34,27" fill="#fff3bf" opacity="0.85"/>
      <path d="M52 12 q7 6 3 13" fill="none" stroke="#ffd93c" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M10 40 q-6 5 -2 11" fill="none" stroke="#ffd93c" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="53" cy="30" r="2" fill="#fff3bf"/>
    </svg>`
  },
  {
    id: "water",
    name: "深海之水",
    color: "#3aa6f5",
    desc: "取自无光深渊的海水，冰冷刺骨。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mat-water-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#74c0fc"/>
          <stop offset="1" stop-color="#1971c2"/>
        </linearGradient>
      </defs>
      <path d="M32 5 C32 5 13 29 13 41 A19 19 0 1 0 51 41 C51 29 32 5 32 5 Z" fill="url(#mat-water-g)" stroke="#14538f" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M20 44 q4 -5 8 0 q4 5 8 0" fill="none" stroke="#d0ebff" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="25" cy="34" r="2.5" fill="#ffffff" opacity="0.6"/>
      <circle cx="38" cy="30" r="1.8" fill="#ffffff" opacity="0.5"/>
      <circle cx="35" cy="50" r="3" fill="#ffffff" opacity="0.4"/>
    </svg>`
  },
  {
    id: "bone",
    name: "骨头化石",
    color: "#efe3c0",
    desc: "来历不明的巨兽腿骨，敲起来梆梆响。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-18 32 32)">
        <rect x="20" y="27.5" width="24" height="9" rx="4.5" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
        <circle cx="19" cy="25.5" r="6" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
        <circle cx="19" cy="38.5" r="6" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
        <circle cx="45" cy="25.5" r="6" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
        <circle cx="45" cy="38.5" r="6" fill="#f1e4c8" stroke="#b9a377" stroke-width="2.5"/>
        <path d="M26 28 L30 34 L34 30" fill="none" stroke="#cbb98d" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="40" cy="32" r="1.5" fill="#cbb98d"/>
      </g>
    </svg>`
  },
  {
    id: "mushroom",
    name: "蘑菇孢子",
    color: "#e03131",
    desc: "发光蘑菇的孢子囊，闻多了会打喷嚏。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M23 35 Q22 50 21 56 L43 56 Q42 50 41 35 Z" fill="#f4e3c1" stroke="#c9a86d" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M9 34 Q12 11 32 9 Q52 11 55 34 Q32 41 9 34 Z" fill="#e03131" stroke="#a61e1e" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="21" cy="24" r="4" fill="#ffffff" opacity="0.85"/>
      <circle cx="35" cy="18" r="3" fill="#ffffff" opacity="0.85"/>
      <circle cx="44" cy="28" r="3.5" fill="#ffffff" opacity="0.85"/>
      <circle cx="30" cy="30" r="2.2" fill="#ffffff" opacity="0.7"/>
      <circle cx="48" cy="12" r="1.8" fill="#ffe3e3" opacity="0.8"/>
      <circle cx="52" cy="20" r="1.4" fill="#ffe3e3" opacity="0.6"/>
      <circle cx="14" cy="14" r="1.6" fill="#ffe3e3" opacity="0.7"/>
    </svg>`
  },
  {
    id: "meteor",
    name: "陨石碎片",
    color: "#8a7bff",
    desc: "六千五百万年前坠落的天外碎片。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M55 6 Q44 12 41 21 Q47 22 51 18 Q56 14 55 6 Z" fill="#ffb703"/>
      <path d="M53 10 Q46 15 44 21 Q48 21 51 18 Q54 15 53 10 Z" fill="#ff7a3c"/>
      <polygon points="26,18 40,22 48,34 44,48 30,52 17,44 14,29" fill="#5f5c7a" stroke="#3d3a55" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="26" cy="30" r="4" fill="#443f63"/>
      <circle cx="37" cy="42" r="3" fill="#443f63"/>
      <circle cx="38" cy="28" r="2" fill="#7bdff2"/>
      <path d="M10 12 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z" fill="#ffd166"/>
      <path d="M54 44 l1.3 3.2 3.2 1.3 -3.2 1.3 -1.3 3.2 -1.3 -3.2 -3.2 -1.3 3.2 -1.3 Z" fill="#ffd166"/>
    </svg>`
  },
  {
    id: "ice",
    name: "冰川结晶",
    color: "#7cd5ff",
    desc: "永不融化的冰川之心，握久了会做雪梦。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mat-ice-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d0ebff"/>
          <stop offset="1" stop-color="#4dabf7"/>
        </linearGradient>
      </defs>
      <polygon points="20,26 30,12 36,26 30,52 22,52" fill="url(#mat-ice-g)" stroke="#1971c2" stroke-width="2.5" stroke-linejoin="round" opacity="0.95"/>
      <polygon points="38,22 48,18 52,30 44,44 38,38" fill="url(#mat-ice-g)" stroke="#1971c2" stroke-width="2.5" stroke-linejoin="round" opacity="0.85"/>
      <polygon points="12,30 20,28 20,40 14,48 10,40" fill="url(#mat-ice-g)" stroke="#1971c2" stroke-width="2.5" stroke-linejoin="round" opacity="0.85"/>
      <path d="M30 18 L27 48" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <path d="M18 12 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4 Z" fill="#e7f5ff"/>
      <circle cx="46" cy="12" r="2" fill="#e7f5ff" opacity="0.8"/>
    </svg>`
  },
  {
    id: "feather",
    name: "翼龙羽毛",
    color: "#4dd4e8",
    desc: "翼龙坠落时留下的羽毛，轻得像风。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mat-feather-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#8ee6f5"/>
          <stop offset="1" stop-color="#15aabf"/>
        </linearGradient>
      </defs>
      <path d="M50 10 C40 12 28 24 24 40 C22 48 18 52 13 55 C24 56 34 52 40 44 C46 36 50 24 50 10 Z" fill="url(#mat-feather-g)" stroke="#0e7c8c" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M50 10 C46 22 38 34 26 44 C22 47 17 51 13 55" fill="none" stroke="#e3fafc" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M40 22 L33 24 M37 29 L30 31 M33 36 L26 38 M29 43 L23 45" stroke="#e3fafc" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
      <circle cx="52" cy="40" r="2" fill="#e3fafc" opacity="0.7"/>
    </svg>`
  },
  {
    id: "slime",
    name: "毒腺粘液",
    color: "#5bd75b",
    desc: "剧毒巨蛙的粘液，千万不要尝。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mat-slime-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8ce99a"/>
          <stop offset="1" stop-color="#2f9e44"/>
        </linearGradient>
      </defs>
      <path d="M11 42 Q13 28 27 28 Q35 20 45 26 Q57 28 54 43 Q57 52 45 54 L20 54 Q8 52 11 42 Z" fill="url(#mat-slime-g)" stroke="#2b8a3e" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M47 48 q4 6 1 10 q-4 -3 -3 -8" fill="#69db7c"/>
      <circle cx="22" cy="38" r="3.5" fill="#b2f2bb" opacity="0.9"/>
      <circle cx="34" cy="33" r="2.2" fill="#b2f2bb" opacity="0.8"/>
      <circle cx="42" cy="44" r="2.6" fill="#b2f2bb" opacity="0.8"/>
      <circle cx="30" cy="46" r="1.8" fill="#9775fa" opacity="0.8"/>
      <circle cx="49" cy="30" r="2" fill="#9775fa" opacity="0.6"/>
      <circle cx="16" cy="30" r="1.6" fill="#b2f2bb" opacity="0.6"/>
    </svg>`
  },
  {
    id: "butterfly-wing",
    name: "精灵蝶翼",
    color: "#e599f7",
    desc: "精灵蝶蜕下的翅膀，磷粉在夜里会发微光。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mat-bw-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f8f0fc"/>
          <stop offset="0.5" stop-color="#e599f7"/>
          <stop offset="1" stop-color="#9775fa"/>
        </linearGradient>
      </defs>
      <path d="M22 26 C20 20 16 16 11 14 M22 26 C24 18 28 15 33 14" fill="none" stroke="#573617" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="22" cy="40" rx="3.5" ry="10" fill="#6b4a2f"/>
      <circle cx="22" cy="28" r="3" fill="#573617"/>
      <path d="M18 28 C12 12 34 4 46 12 C54 18 50 28 40 30 C50 32 54 42 46 50 C38 56 24 50 20 40 Z" fill="url(#mat-bw-g)" stroke="#862e9c" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M22 30 L40 16 M22 36 L44 34 M24 44 L42 46" stroke="#f8f0fc" stroke-width="1.6" opacity="0.7" stroke-linecap="round"/>
      <circle cx="42" cy="22" r="3" fill="#fff" opacity="0.75"/>
      <circle cx="38" cy="42" r="2.2" fill="#fff" opacity="0.6"/>
      <path d="M55 26 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4 Z" fill="#ffd166"/>
    </svg>`
  },
  {
    id: "moth-dust",
    name: "荧光蝶粉",
    color: "#f783ac",
    desc: "夜光蝶翅膀上扫落的鳞粉，据说能让人做奇怪的梦。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mat-md-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fcc2d7"/>
          <stop offset="1" stop-color="#c2255c"/>
        </linearGradient>
      </defs>
      <path d="M12 45 Q15 33 28 33 Q33 23 45 27 Q55 30 53 43 Q56 52 44 54 L20 54 Q9 52 12 45 Z" fill="url(#mat-md-g)" stroke="#a61e4d" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="24" cy="42" r="3" fill="#ffd6e0" opacity="0.9"/>
      <circle cx="36" cy="38" r="2.2" fill="#ffd6e0" opacity="0.9"/>
      <circle cx="44" cy="46" r="2.6" fill="#66d9e8" opacity="0.9"/>
      <circle cx="30" cy="48" r="1.8" fill="#66d9e8" opacity="0.8"/>
      <circle cx="18" cy="22" r="2" fill="#fcc2d7" opacity="0.8"/>
      <circle cx="46" cy="13" r="2.4" fill="#66d9e8" opacity="0.8"/>
      <circle cx="54" cy="33" r="1.6" fill="#fcc2d7" opacity="0.8"/>
      <path d="M9 30 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 Z" fill="#ffd166" opacity="0.9"/>
      <path d="M50 6 l1 2.6 2.6 1 -2.6 1 -1 2.6 -1 -2.6 -2.6 -1 2.6 -1 Z" fill="#fff" opacity="0.9"/>
    </svg>`
  },
  {
    id: "star-core",
    name: "星辰之核",
    color: "#ffd43b",
    rare: true,
    desc: "坠落凡间的星星内核，握在手里微微发烫。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="mat-sc-g" cx="0.5" cy="0.5" r="0.55">
          <stop offset="0" stop-color="#fff7d6"/><stop offset="0.55" stop-color="#ffd43b"/><stop offset="1" stop-color="#f08c00"/>
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="17" fill="#ffd43b" opacity="0.22"/>
      <path d="M32 7 C34.5 21 43 29.5 57 32 C43 34.5 34.5 43 32 57 C29.5 43 21 34.5 7 32 C21 29.5 29.5 21 32 7 Z" fill="url(#mat-sc-g)" stroke="#e8590c" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M12 20 L18 24 M52 20 L46 24 M12 44 L18 40 M52 44 L46 40" stroke="#ffe066" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="24" cy="46" r="1.6" fill="#fff7d6"/>
    </svg>`
  },
  {
    id: "dragon-blood",
    name: "龙血结晶",
    color: "#ff6b6b",
    rare: true,
    desc: "远古巨龙血液凝成的结晶，还在缓缓搏动。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mat-db-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffc9c9"/><stop offset="0.5" stop-color="#ff6b6b"/><stop offset="1" stop-color="#c92a2a"/>
        </linearGradient>
      </defs>
      <polygon points="32,6 43,22 39,52 25,52 21,22" fill="url(#mat-db-g)" stroke="#9c1c1c" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M32 12 L32 48 M25 26 L32 19 M39 26 L32 19" stroke="#ffb3b3" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
      <ellipse cx="27" cy="34" rx="2.5" ry="5" fill="#fff" opacity="0.45"/>
      <path d="M30 56 q3 5 0 8 q-4 -3 0 -8" fill="#e03131"/>
    </svg>`
  },
  {
    id: "moon-shard",
    name: "月光碎片",
    color: "#91a7ff",
    rare: true,
    desc: "碎裂的月光，靠近时会听见轻轻的潮声。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mat-ms-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#dbe4ff"/><stop offset="1" stop-color="#748ffc"/>
        </linearGradient>
      </defs>
      <path d="M40 8 A24 24 0 1 0 40 56 A24 24 0 0 1 40 8 Z" fill="url(#mat-ms-g)" stroke="#4c6ef5" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="26" cy="24" r="3" fill="#9bb1f8" opacity="0.8"/>
      <circle cx="21" cy="40" r="2" fill="#9bb1f8" opacity="0.8"/>
      <circle cx="30" cy="47" r="1.6" fill="#9bb1f8" opacity="0.7"/>
      <path d="M52 14 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4 Z" fill="#edf2ff" opacity="0.9"/>
      <circle cx="14" cy="14" r="1.6" fill="#edf2ff" opacity="0.7"/>
    </svg>`
  },
  {
    id: "chaos-ember",
    name: "混沌余烬",
    color: "#9775fa",
    rare: true,
    desc: "创世之火烧剩的余烬，据说能点燃新的物种。",
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mat-ce-f" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stop-color="#5f3dc4"/><stop offset="1" stop-color="#9775fa"/>
        </linearGradient>
      </defs>
      <path d="M32 6 C24 16 22 22 26 30 C20 28 18 24 17 20 C12 28 14 36 20 42 L44 42 C50 34 50 24 44 16 C43 22 40 25 37 26 C40 18 38 12 32 6 Z" fill="url(#mat-ce-f)" opacity="0.9"/>
      <polygon points="14,42 50,42 46,56 18,56" fill="#3b2f78" stroke="#241b47" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M22 46 L28 50 M34 46 L40 51 M28 46 L26 53" stroke="#b197fc" stroke-width="2" stroke-linecap="round"/>
      <circle cx="32" cy="48" r="1.6" fill="#e599f7"/>
    </svg>`
  }
];

const MATERIAL_MAP = {};
MATERIALS.forEach(m => { MATERIAL_MAP[m.id] = m; });

function matIcon(id) {
  const m = MATERIAL_MAP[id];
  return m ? m.svg : "";
}
