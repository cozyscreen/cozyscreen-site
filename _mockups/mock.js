// Draws one placeholder screen: mock.html?screen=home (portrait or landscape comes from the window size).
// Everything is invented: kid names, channel names, titles and thumbnails (pastel shapes only).
(function () {
  const land = innerWidth > innerHeight;
  if (land) document.body.classList.add("land");
  const screen = new URLSearchParams(location.search).get("screen") || "home";

  const INK = "#1F2A27", GRAY = "#67625C";
  const PASTELS = [
    ["#8FD3E0", "#15606B"], ["#FFC9DA", "#8A1F45"], ["#FFE08A", "#6B4E00"],
    ["#BDE7A8", "#2F5216"], ["#D9CCFF", "#4B3B9A"], ["#FFD1B0", "#8A3A1F"],
  ];

  // ---------- Animal avatars (bear, bunny, cat, frog, owl, panda) ----------
  function animal(kind, bg) {
    const eye = (x, y, r = 3.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
    const smile = (y = 70, w = 7) => `<path d="M${50 - w} ${y} Q50 ${y + 6} ${50 + w} ${y}" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    const cheeks = (y = 64, c = "#FF9FB4") => `<circle cx="31" cy="${y}" r="5" fill="${c}" opacity=".6"/><circle cx="69" cy="${y}" r="5" fill="${c}" opacity=".6"/>`;
    let f = "";
    if (kind === "bear") f = `<circle cx="28" cy="32" r="12" fill="#B07A4F"/><circle cx="72" cy="32" r="12" fill="#B07A4F"/><circle cx="28" cy="32" r="6" fill="#E3B48C"/><circle cx="72" cy="32" r="6" fill="#E3B48C"/><circle cx="50" cy="57" r="30" fill="#B07A4F"/><ellipse cx="50" cy="67" rx="13" ry="10" fill="#F1D3B3"/><ellipse cx="50" cy="62" rx="5" ry="3.6" fill="${INK}"/>${eye(39, 51)}${eye(61, 51)}${smile(69, 5)}`;
    if (kind === "panda") f = `<circle cx="28" cy="31" r="12" fill="${INK}"/><circle cx="72" cy="31" r="12" fill="${INK}"/><circle cx="50" cy="57" r="30" fill="#fff"/><ellipse cx="38" cy="53" rx="8" ry="10" fill="${INK}" transform="rotate(25 38 53)"/><ellipse cx="62" cy="53" rx="8" ry="10" fill="${INK}" transform="rotate(-25 62 53)"/><circle cx="39" cy="52" r="2.6" fill="#fff"/><circle cx="61" cy="52" r="2.6" fill="#fff"/><ellipse cx="50" cy="65" rx="5" ry="3.6" fill="${INK}"/>${smile(70, 5)}`;
    if (kind === "bunny") f = `<ellipse cx="38" cy="25" rx="8" ry="20" fill="#F7F2EC"/><ellipse cx="62" cy="25" rx="8" ry="20" fill="#F7F2EC"/><ellipse cx="38" cy="26" rx="4" ry="14" fill="#FFB3C6"/><ellipse cx="62" cy="26" rx="4" ry="14" fill="#FFB3C6"/><circle cx="50" cy="61" r="27" fill="#F7F2EC"/>${eye(40, 56)}${eye(60, 56)}<ellipse cx="50" cy="65" rx="4" ry="3" fill="#FF8FA8"/>${smile(70, 5)}${cheeks(66)}`;
    if (kind === "cat") f = `<path d="M24 46 L28 18 L46 34 Z" fill="#F2A65A"/><path d="M76 46 L72 18 L54 34 Z" fill="#F2A65A"/><path d="M29 38 L31 25 L40 33 Z" fill="#FFD9B5"/><path d="M71 38 L69 25 L60 33 Z" fill="#FFD9B5"/><circle cx="50" cy="58" r="29" fill="#F2A65A"/><path d="M44 31 L46 40 M50 30 L50 40 M56 31 L54 40" stroke="#D9863A" stroke-width="3" stroke-linecap="round"/>${eye(39, 55)}${eye(61, 55)}<path d="M46 63 L54 63 L50 67 Z" fill="#FF8FA8"/>${smile(70, 5)}<path d="M20 62 L33 64 M20 70 L33 68 M80 62 L67 64 M80 70 L67 68" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>`;
    if (kind === "frog") f = `<circle cx="34" cy="38" r="13" fill="#6DBB5C"/><circle cx="66" cy="38" r="13" fill="#6DBB5C"/><ellipse cx="50" cy="62" rx="33" ry="24" fill="#6DBB5C"/><circle cx="34" cy="37" r="8.5" fill="#fff"/><circle cx="66" cy="37" r="8.5" fill="#fff"/>${eye(35, 38, 4.2)}${eye(65, 38, 4.2)}<path d="M34 66 Q50 78 66 66" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>${cheeks(64, "#FF8FA8")}`;
    if (kind === "owl") f = `<path d="M24 34 L30 18 L40 30 Z" fill="#8E6BC8"/><path d="M76 34 L70 18 L60 30 Z" fill="#8E6BC8"/><ellipse cx="50" cy="58" rx="30" ry="31" fill="#8E6BC8"/><ellipse cx="50" cy="70" rx="17" ry="15" fill="#C9B6EE"/><circle cx="38" cy="47" r="11" fill="#fff"/><circle cx="62" cy="47" r="11" fill="#fff"/>${eye(39, 48, 5)}${eye(61, 48, 5)}<path d="M45 56 L55 56 L50 63 Z" fill="#FFB347"/>`;
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="${bg}"/><g transform="translate(0 2)">${f}</g></svg>`;
  }
  const KIDS = [
    { name: "Milo", a: "bear", bg: "#8FD3E0", ch: 6, fav: 12 },
    { name: "Lulu", a: "bunny", bg: "#FFC9DA", ch: 5, fav: 9 },
    { name: "Nora", a: "owl", bg: "#D9CCFF", ch: 4, fav: 7 },
    { name: "Theo", a: "frog", bg: "#BDE7A8", ch: 3, fav: 4 },
  ];

  // ---------- Pastel thumbnails ----------
  function thumb(kind, i) {
    const [bg] = PASTELS[i % 6];
    let s = "";
    const star = (x, y, r, c) => { let p = ""; for (let k = 0; k < 10; k++) { const a = Math.PI / 5 * k - Math.PI / 2, rr = k % 2 ? r * .45 : r; p += `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)} `; } return `<polygon points="${p}" fill="${c}"/>`; };
    switch (kind) {
      case "hills": s = `<circle cx="122" cy="26" r="13" fill="#FFF6D6"/><ellipse cx="45" cy="98" rx="70" ry="38" fill="#9ED98B"/><ellipse cx="125" cy="104" rx="70" ry="40" fill="#7CC46B"/>`; break;
      case "truck": s = `<rect y="70" width="160" height="20" fill="#E3DCD1"/><rect x="36" y="38" width="62" height="32" rx="6" fill="#FF7B66"/><rect x="98" y="46" width="28" height="24" rx="5" fill="#FF9A87"/><rect x="104" y="50" width="16" height="10" rx="2" fill="#fff"/><circle cx="56" cy="72" r="9" fill="${INK}"/><circle cx="112" cy="72" r="9" fill="${INK}"/><circle cx="56" cy="72" r="3.5" fill="#fff"/><circle cx="112" cy="72" r="3.5" fill="#fff"/><rect x="44" y="44" width="12" height="7" rx="2" fill="#FFE08A"/>`; break;
      case "stars": s = `<circle cx="118" cy="32" r="16" fill="#FFF6D6"/><circle cx="124" cy="27" r="14" fill="${bg}"/>${star(36, 30, 8, "#FFF6D6")}${star(66, 58, 6, "#FFF6D6")}${star(30, 70, 5, "#fff")}${star(92, 22, 5, "#fff")}${star(100, 70, 7, "#FFE08A")}`; break;
      case "ocean": s = `<path d="M0 52 Q20 42 40 52 T80 52 T120 52 T160 52 V90 H0Z" fill="#5DB8CF"/><ellipse cx="74" cy="68" rx="16" ry="9" fill="#FFB347"/><path d="M58 68 L48 60 L48 76 Z" fill="#FFB347"/><circle cx="82" cy="66" r="2.2" fill="${INK}"/><circle cx="110" cy="40" r="3" fill="#fff" opacity=".8"/><circle cx="116" cy="30" r="2" fill="#fff" opacity=".8"/>`; break;
      case "balloons": s = `<path d="M50 50 Q46 70 54 88 M80 44 Q84 66 78 88 M110 52 Q106 70 112 88" stroke="${GRAY}" stroke-width="1.4" fill="none"/><ellipse cx="50" cy="38" rx="14" ry="17" fill="#FF8FA8"/><ellipse cx="80" cy="30" rx="14" ry="17" fill="#5DB8CF"/><ellipse cx="110" cy="40" rx="14" ry="17" fill="#7CC46B"/>`; break;
      case "blocks": s = `<rect x="44" y="58" width="26" height="26" rx="5" fill="#FF8FA8"/><rect x="72" y="58" width="26" height="26" rx="5" fill="#8FD3E0"/><rect x="100" y="58" width="26" height="26" rx="5" fill="#9ED98B"/><rect x="58" y="30" width="26" height="26" rx="5" fill="#B59CF0"/><rect x="86" y="30" width="26" height="26" rx="5" fill="#FFB347"/><rect x="72" y="4" width="26" height="24" rx="5" fill="#fff"/>`; break;
      case "rainbow": s = `<path d="M30 84 A50 50 0 0 1 130 84" stroke="#FF8FA8" stroke-width="10" fill="none"/><path d="M42 84 A38 38 0 0 1 118 84" stroke="#FFD166" stroke-width="10" fill="none"/><path d="M54 84 A26 26 0 0 1 106 84" stroke="#7CC46B" stroke-width="10" fill="none"/><path d="M66 84 A14 14 0 0 1 94 84" stroke="#5DB8CF" stroke-width="10" fill="none"/><ellipse cx="34" cy="84" rx="16" ry="8" fill="#fff"/><ellipse cx="126" cy="84" rx="16" ry="8" fill="#fff"/>`; break;
      case "rocket": s = `${star(30, 24, 5, "#fff")}${star(130, 66, 4, "#fff")}<path d="M80 12 C96 26 96 52 90 64 H70 C64 52 64 26 80 12Z" fill="#fff"/><circle cx="80" cy="36" r="7" fill="#5DB8CF"/><path d="M70 50 L58 68 L70 64Z M90 50 L102 68 L90 64Z" fill="#FF7B66"/><path d="M72 66 Q80 86 88 66Z" fill="#FFB347"/>`; break;
      case "dino": s = `<rect y="74" width="160" height="16" fill="#9ED98B"/><ellipse cx="74" cy="58" rx="30" ry="17" fill="#5FAF7A"/><path d="M96 54 Q112 40 108 22" stroke="#5FAF7A" stroke-width="13" fill="none" stroke-linecap="round"/><ellipse cx="112" cy="20" rx="12" ry="8" fill="#5FAF7A"/><circle cx="115" cy="18" r="2" fill="${INK}"/><path d="M46 60 Q30 64 22 56" stroke="#5FAF7A" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="58" y="66" width="8" height="12" rx="3" fill="#5FAF7A"/><rect x="82" y="66" width="8" height="12" rx="3" fill="#5FAF7A"/><path d="M56 42 L61 33 L66 41 L71 31 L76 41 L81 33 L86 43Z" fill="#FFB347"/>`; break;
      case "train": s = `<rect y="74" width="160" height="4" fill="${GRAY}" opacity=".5"/><rect x="24" y="44" width="36" height="26" rx="5" fill="#FF8FA8"/><rect x="64" y="44" width="36" height="26" rx="5" fill="#FFD166"/><rect x="104" y="32" width="34" height="38" rx="5" fill="#5DB8CF"/><rect x="110" y="38" width="14" height="12" rx="2" fill="#fff"/><g fill="${INK}"><circle cx="34" cy="72" r="5"/><circle cx="50" cy="72" r="5"/><circle cx="74" cy="72" r="5"/><circle cx="90" cy="72" r="5"/><circle cx="114" cy="72" r="5"/><circle cx="130" cy="72" r="5"/></g>`; break;
    }
    return `<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="90" fill="${bg}"/>${s}</svg>`;
  }
  const heart = (c = "#FF6B4A", w = 16) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3.3 4.5 7 4.5c2.1 0 3.6 1.1 5 2.9 1.4-1.8 2.9-2.9 5-2.9 3.7 0 6 3.7 4.5 7.3C19.5 16.4 12 21 12 21z" fill="${c}"/></svg>`;

  const VIDEOS = [
    ["The Big Red Fire Truck Song", "Tiny Trucks", "truck", "3:48"],
    ["Counting Stars Up to Ten", "Starry Stories", "stars", "6:12"],
    ["Rainbow Colors Dance Party", "Bubble Beats", "rainbow", "4:05"],
    ["Under the Sea with Finn the Fish", "Ocean Friends", "ocean", "9:31"],
    ["Let's Build a Block Tower!", "Little Builders", "blocks", "7:20"],
    ["Rocket Trip to the Moon", "Starry Stories", "rocket", "11:02"],
    ["Five Little Balloons", "Sunny Songs", "balloons", "2:58"],
    ["Dino Stomp Song", "Dino Den", "dino", "3:33"],
    ["Sleepy Hills Bedtime Story", "Starry Stories", "hills", "14:40"],
    ["ABC Train Ride", "Sunny Songs", "train", "5:16"],
    ["Garbage Truck Morning", "Tiny Trucks", "truck", "8:44"],
    ["Ocean Animals for Kids", "Ocean Friends", "ocean", "12:09"],
    ["Building a Bridge", "Little Builders", "blocks", "10:27"],
    ["Hello Song for Little Ones", "Sunny Songs", "balloons", "3:01"],
    ["How Do Rockets Fly?", "Starry Stories", "rocket", "6:48"],
    ["Big Dinosaurs, Little Dinosaurs", "Dino Den", "dino", "9:15"],
  ];
  const TRUCKS = [
    ["The Big Red Fire Truck Song", "truck", "3:48"], ["Garbage Truck Morning", "truck", "8:44"],
    ["Diggers at the Building Site", "blocks", "12:30"], ["Choo Choo! The Freight Train", "train", "6:05"],
    ["Tow Truck to the Rescue", "truck", "7:12"], ["Cement Mixer Song", "blocks", "2:59"],
    ["Trucks on the Hill Road", "hills", "10:41"], ["The Colorful Car Wash", "rainbow", "5:37"],
    ["Ice Cream Truck Day", "truck", "4:22"], ["Big Train, Little Train", "train", "9:03"],
    ["Rocket Truck Count Down", "rocket", "3:27"], ["Dump Truck Dance", "truck", "4:48"],
    ["Fire Station Visit", "truck", "13:15"], ["Bulldozer Builds a Park", "blocks", "8:06"],
    ["Bedtime for Little Trucks", "stars", "11:50"], ["Monster Truck Colors", "rainbow", "5:55"],
  ];

  const card = (t, c, kind, d, i, fav) => `<div class="card"><div class="thumb">${thumb(kind, i)}<span class="dur">${d}</span>${fav ? `<span class="fav">${heart()}</span>` : ""}</div><div class="t">${t}</div><div class="c">${c}</div></div>`;
  const grid = (items) => `<div class="grid">${items.join("")}</div>`;

  // ---------- Icons ----------
  const ic = {
    home: (c) => `<svg width="30" height="30" viewBox="0 0 24 24"><path d="M3 11.2 12 3.8l9 7.4V20a1.2 1.2 0 0 1-1.2 1.2H15v-6.4H9v6.4H4.2A1.2 1.2 0 0 1 3 20z" fill="${c}"/></svg>`,
    fav: (c) => heart(c, 30),
    chan: (c) => `<svg width="28" height="28" viewBox="0 0 24 24" fill="${c}"><rect x="2" y="2" width="9" height="9" rx="2.4"/><rect x="13" y="2" width="9" height="9" rx="2.4"/><rect x="2" y="13" width="9" height="9" rx="2.4"/><rect x="13" y="13" width="9" height="9" rx="2.4"/></svg>`,
    search: (c, w = 30) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.8" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>`,
    set: (c) => `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2.3" fill="${c}"/><circle cx="15" cy="12" r="2.3" fill="${c}"/><circle cx="7" cy="18" r="2.3" fill="${c}"/></svg>`,
    shuffle: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6B4E00" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h3.5c4.5 0 6.5 10 11 10H21M3 17h3.5c1.7 0 3-1.4 4-3M14 9c1-1.3 2.2-2 3.5-2H21M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>`,
    refresh: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/></svg>`,
    lock: (c = INK, w = 20) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="${c}"><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="${c}" stroke-width="2.6" fill="none"/></svg>`,
    shield: `<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" fill="#2F5216"/><path d="m8 12 3 3 5-6" stroke="#E9F7CF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    check: (c = "#2E8B57") => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>`,
    back: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
    del: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M8 5h12v14H8l-6-7z"/><path d="m11 9 6 6m0-6-6 6" stroke-linecap="round"/></svg>`,
  };
  const TOPICS = [
    ["Trucks", "#8FD3E0", "#15606B", `<rect x="3" y="7" width="11" height="9" rx="1.5"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2.2"/><circle cx="17" cy="18" r="2.2"/>`],
    ["Animals", "#FFC9DA", "#8A1F45", `<circle cx="6" cy="9" r="2.2"/><circle cx="10" cy="5.5" r="2.2"/><circle cx="14" cy="5.5" r="2.2"/><circle cx="18" cy="9" r="2.2"/><path d="M12 11c3 0 6 4 6 6.5 0 2-2 2.5-3 2.2-1-.3-2-.7-3-.7s-2 .4-3 .7c-1 .3-3-.2-3-2.2C6 15 9 11 12 11z"/>`],
    ["Songs", "#FFE08A", "#6B4E00", `<path d="M9 17V5l11-2v12" stroke="currentColor" stroke-width="2.4" fill="none"/><circle cx="6.5" cy="17.5" r="3"/><circle cx="17.5" cy="15.5" r="3"/>`],
    ["Colors", "#BDE7A8", "#2F5216", `<circle cx="8" cy="9" r="4"/><circle cx="16" cy="9" r="4" opacity=".7"/><circle cx="12" cy="16" r="4" opacity=".5"/>`],
    ["Building", "#D9CCFF", "#4B3B9A", `<rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/><rect x="8" y="4" width="8" height="8" rx="1.5"/>`],
    ["Space", "#FFD1B0", "#8A3A1F", `<path d="M12 2c3.5 3 4 8 2.5 12h-5C8 10 8.5 5 12 2z"/><path d="M9.5 11 6 16l3.5-1zM14.5 11 18 16l-3.5-1zM10.5 15.5h3L12 21z"/>`],
    ["Dinosaurs", "#8FD3E0", "#15606B", `<path d="M4 18c0-5 3-8 8-8h2c0-3 1-6 4-6 2 0 3 1.5 3 3s-1 2-3 2v5c0 2-1 4-3 4v2h-2v-2H9v2H7v-2c-2 0-3 0-3 0z"/>`],
    ["Ocean", "#FFC9DA", "#8A1F45", `<path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0v2c-2-2-4-2-6 0s-4 2-6 0-4-2-6 0zM2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0v2c-2-2-4-2-6 0s-4 2-6 0-4-2-6 0z"/>`],
    ["Stories", "#FFE08A", "#6B4E00", `<path d="M3 5c3-1 6-1 8.5 1v14C9 18 6 18 3 19zM21 5c-3-1-6-1-8.5 1v14c2.5-2 5.5-2 8.5-1z"/>`],
  ];

  // ---------- Pieces ----------
  const status = `<div class="status"><span>9:41 &nbsp;Mon Dec 7</span><span class="r"><svg width="18" height="13" viewBox="0 0 18 13"><path d="M9 12.5 6.6 9.8a3.4 3.4 0 0 1 4.8 0zM3.6 6.9a7.6 7.6 0 0 1 10.8 0l-1.6 1.7a5.3 5.3 0 0 0-7.6 0zM.8 4a11.6 11.6 0 0 1 16.4 0l-1.5 1.6a9.4 9.4 0 0 0-13.4 0z" fill="${INK}"/></svg>100% <span class="batt"><i></i></span></span></div>`;
  function tabbar(on) {
    const tabs = [["home", "Home"], ["fav", "Favorites"], ["chan", "Channels"], ["search", "Search"], ["set", "Settings"]];
    return `<nav class="tabbar">${tabs.map(([k, l]) => `<div class="tab ${k === on ? "on" : ""}"><div class="ic">${ic[k](k === on ? INK : GRAY)}</div>${l}</div>`).join("")}</nav><div class="homebar"></div>`;
  }
  const page = (inner, tab) => status + `<main class="screen ${tab ? "" : "full"}">${inner}</main>` + (tab ? tabbar(tab) : `<div class="homebar"></div>`);
  const av = (k, w) => `<span class="av" style="width:${w}px;height:${w}px;display:block">${animal(k.a, k.bg)}</span>`;
  const sw = (on) => `<span class="sw ${on ? "on" : ""}"></span>`;
  const n = land ? 16 : 15;

  const S = {
    "who-is-watching": () => page(`<div class="who"><div class="logo"></div><h1>Who's watching?</h1><div class="kids">${KIDS.map(k => `<div class="kid">${animal(k.a, k.bg)}${k.name}</div>`).join("")}</div><span class="pill">${ic.lock(INK, 18)} Parent Settings</span></div>`),

    home: () => page(`<div class="header"><div class="hl"><div class="logo"></div><h1>Hi, Milo!</h1></div><div class="hl">${av(KIDS[0], 56)}<span class="round yellow">${ic.shuffle}</span><span class="round mint">${ic.refresh}</span></div></div>
      <div class="content"><div class="section-title"><h2>Newest videos</h2><span>From 6 channels</span></div>${grid(VIDEOS.slice(0, n).map((v, i) => card(v[0], v[1], v[2], v[3], i, i === 2 || i === 7)))}</div>`, "home"),

    channels: () => page(`<div class="header"><h1>Channels</h1><span class="detail">8 approved</span></div><div class="content"><div class="tiles">${["Sunny Songs", "Tiny Trucks", "Starry Stories", "Bubble Beats", "Little Builders", "Ocean Friends", "Dino Den", "Rainbow Room"].map((c, i) => `<div class="tile" style="background:${PASTELS[i % 6][0]}"><span class="circ" style="color:${PASTELS[i % 6][1]}">${c[0]}</span>${c}</div>`).join("")}</div></div>`, "chan"),

    "channel-library": () => page(`<div class="header"><span class="pill">${ic.back} Channels</span><div style="text-align:right"><h1 style="font-size:30px">Tiny Trucks</h1><span class="detail">1,240 videos</span></div></div>
      <div class="content">${grid(TRUCKS.slice(0, n).map((v, i) => card(v[0], "Tiny Trucks", v[1], v[2], i + 1, i === 0)))}</div>`, "chan"),

    favorites: () => page(`<div class="header"><h1>Favorites</h1><span class="detail">9 saved</span></div><div class="content">${grid([2, 7, 0, 3, 9, 5, 13, 4, 15, 1, 10, 6, 8, 11, 12, 14].slice(0, n).map((j, i) => card(VIDEOS[j][0], VIDEOS[j][1], VIDEOS[j][2], VIDEOS[j][3], j, true)))}</div>`, "fav"),

    search: () => page(`<div class="header"><h1>Search</h1></div><div class="content"><div class="field">${ic.search("#9A938B", 26)}<span class="q">trucks</span><span class="pill" style="box-shadow:none;background:#F4F0E9">Clear</span></div>
      <div class="note">${ic.shield} Only searches videos from your approved channels</div>
      <div class="section-title"><h2>12 videos for “trucks”</h2></div>${grid(TRUCKS.slice(0, land ? 12 : 12).map((v, i) => card(v[0], i % 3 ? "Tiny Trucks" : "Little Builders", v[1], v[2], i + 2, false)))}</div>`, "search"),

    "voice-search": () => {
      const mic = `<svg width="230" height="230" viewBox="0 0 230 230"><circle cx="115" cy="122" r="108" fill="#3CC6A8" opacity=".12"/><circle cx="115" cy="122" r="96" fill="#3CC6A8" opacity=".18"/><circle cx="62" cy="52" r="31" fill="${INK}"/><circle cx="168" cy="52" r="31" fill="${INK}"/><circle cx="115" cy="122" r="90" fill="#3CC6A8" stroke="${INK}" stroke-width="10"/><rect x="99" y="80" width="32" height="56" rx="16" fill="${INK}"/><path d="M85 118a30 30 0 0 0 60 0M115 148v16M100 166h30" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`;
      return page(`<div class="header"><h1>Search</h1></div><div class="content"><div class="field">${ic.search("#9A938B", 26)}<span class="ph">Type to search</span></div><div class="note">${ic.shield} Only searches videos from your approved channels</div>
      <div class="voicewrap"><div class="voice">${mic}<span class="label">Listening…</span></div><div class="topics">${TOPICS.map(([t, bg, inkc, p]) => `<div class="topic" style="background:${bg};color:${inkc}"><svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor">${p}</svg>${t}</div>`).join("")}</div></div></div>`, "search");
    },

    "add-channels": () => {
      const res = [["Dino Den", "248K subscribers", "D", 3, "added", true], ["Dino Dance Party", "1.2M subscribers", "D", 0, "add"], ["Dinosaur Doodles", "86K subscribers", "D", 4, "add"], ["Little Dino Songs", "412K subscribers", "L", 1, "add"], ["Dino Facts for Kids", "Subscribers hidden", "D", 5, "add"]];
      const rows = res.map(([nm, sub, ch, p, st, top]) => `<div class="row"><span class="initial" style="background:${PASTELS[p][0]};color:${PASTELS[p][1]}">${ch}</span><span class="grow">${nm}${top ? '<span class="toplabel">Top match</span>' : ""}<span class="sub">${sub}</span></span>${st === "added" ? `<span class="added">${ic.check()} Added</span>` : `<span class="pill mintp" style="padding:10px 20px">+ Add</span>`}</div>`).join("");
      const forCard = `<div class="sec">Adding for</div><div class="pcard" style="padding:16px 18px"><div class="chips">${KIDS.slice(0, 2).map(k => `<span class="chipk on">${animal(k.a, k.bg)}${k.name}</span>`).join("")}${KIDS.slice(2).map(k => `<span class="chipk">${animal(k.a, k.bg)}${k.name}</span>`).join("")}</div></div>`;
      const sofar = `<div class="sec">Added so far</div><div class="pcard">${[["Sunny Songs", "S", 2], ["Tiny Trucks", "T", 0], ["Dino Den", "D", 3]].map(([nm, ch, p]) => `<div class="row"><span class="initial" style="background:${PASTELS[p][0]};color:${PASTELS[p][1]}">${ch}</span><span class="grow">${nm}</span>${ic.check()}</div>`).join("")}</div>`;
      const search = `<div class="field">${ic.search("#9A938B", 26)}<span class="q">dino</span><span class="pill teal">Search</span></div><div class="sec" style="margin-top:22px">Results</div><div class="pcard">${rows}</div>`;
      return page(`<div class="header"><span class="pill">${ic.back} Settings</span><h1 style="font-size:30px">Add channels</h1></div><div class="content">${land ? `<div class="cols"><div>${search}</div><div>${forCard}${sofar}</div></div>` : `${forCard}${search}`}</div>`, "set");
    },

    profiles: () => {
      const list = `<div class="sec">Kids</div><div class="pcard">${KIDS.map((k, i) => `<div class="row" ${i === 0 && land ? 'style="background:#F4F0E9"' : ""}><span class="handle">≡</span>${av(k, 60)}<span class="grow" style="font-size:20px;font-weight:600">${k.name}<span class="sub">${k.ch} channels · ${k.fav} favorites</span></span><span class="chev">›</span></div>`).join("")}<div class="row" style="color:#15606B;font-weight:600"><span style="font-size:28px;width:24px;text-align:center">+</span> Add profile</div></div>
        <div class="sec">Switching</div><div class="pcard"><div class="row"><span class="grow">Require PIN to switch profiles<span class="sub">Off: kids tap their own face to switch.</span></span>${sw(false)}</div></div>`;
      const k = KIDS[0];
      const detail = `<div class="pcard" style="padding:26px 20px 10px;text-align:center"><div style="width:130px;margin:0 auto 12px">${animal(k.a, k.bg)}</div><div style="font-size:30px;font-weight:600">${k.name}</div><div style="color:${GRAY};margin:4px 0 14px">Greeting: “Hi, Milo!”</div><span class="pill teal">Edit</span><div style="height:16px"></div></div>
        <div class="pcard"><div class="row"><span class="grow">Approved channels</span><span class="val">6</span><span class="chev">›</span></div><div class="row"><span class="grow">Favorites</span><span class="val">12</span><span class="chev">›</span></div><div class="row"><span class="grow">Blocked videos</span><span class="val">2</span><span class="chev">›</span></div><div class="row"><span class="grow">Max video length</span><span class="val">20 min</span><span class="chev">›</span></div></div>`;
      return page(`<div class="header"><span class="pill">${ic.back} Settings</span><h1 style="font-size:30px">Profiles</h1></div><div class="content">${land ? `<div class="cols"><div>${list}</div><div><div class="sec">Milo</div>${detail}</div></div>` : list}</div>`, "set");
    },

    filters: () => {
      const kids = `<div class="sec">Kids</div><div class="pcard"><div class="row"><span class="grow">Settings for</span><div class="chips">${KIDS.slice(0, 2).map((k, i) => `<span class="chipk ${i === 0 ? "on" : ""}">${animal(k.a, k.bg)}${k.name}</span>`).join("")}</div></div></div>`;
      const filt = `<div class="sec">Filters</div><div class="pcard"><div class="row"><span class="grow">Hide Shorts<span class="sub">For everyone.</span></span>${sw(true)}</div><div class="row" style="padding-bottom:10px"><span class="grow">Max video length<span class="sub">For Milo. Longer videos are hidden.</span></span></div><div class="seg"><span>Off</span><span>10 min</span><span class="on">20 min</span><span>30 min</span><span>60 min</span></div><div class="row"><span class="grow">Only show videos marked Made for Kids<span class="sub">For Milo.</span></span>${sw(true)}</div></div>`;
      const vids = `<div class="sec">Videos &amp; search</div><div class="pcard"><div class="row"><span class="grow">Blocked videos</span><span class="val">2</span><span class="chev">›</span></div><div class="row"><span class="grow">Search topics</span><span class="val">9</span><span class="chev">›</span></div><div class="row" style="color:#15606B;font-weight:600"><span class="grow">Refresh all now</span></div></div>`;
      const note = `<p style="color:${GRAY};font-size:15px;margin:4px 8px">This app only shows channels you approve. These limits are set by you, not by YouTube.</p>`;
      return page(`<div class="header"><h1>Parent Settings</h1><span class="pill">Lock</span></div><div class="content">${land ? `<div class="cols"><div>${kids}${filt}</div><div>${vids}${note}</div></div>` : kids + filt + vids + `<div class="sec">Security</div><div class="pcard"><div class="row"><span class="grow">Change PIN</span><span class="chev">›</span></div></div>` + note}</div>`, "set");
    },

    "parent-settings": () => {
      const kids = `<div class="sec">Kids</div><div class="pcard"><div class="row"><span class="grow">Profiles</span><span style="display:flex">${KIDS.map((k, i) => `<span style="margin-left:${i ? -12 : 0}px;border:3px solid #fff;border-radius:50%;display:block">${animal(k.a, k.bg).replace("<svg", '<svg width="38" height="38"')}</span>`).join("")}</span><span class="val">Milo, Lulu, Nora, Theo</span><span class="chev">›</span></div></div>`;
      const chans = `<div class="sec">Milo's channels</div><div class="pcard"><div class="row">${ic.search("#9A938B", 22)}<span class="grow" style="color:#9A938B">Search for a channel</span></div>${[["Dino Den", "Synced 312 videos", "D", 3], ["Tiny Trucks", "Synced 1,240 videos", "T", 0], ["Sunny Songs", "Syncing 300 of about 860", "S", 2]].map(([nm, s, ch, p]) => `<div class="row"><span class="initial" style="background:${PASTELS[p][0]};color:${PASTELS[p][1]}">${ch}</span><span class="grow">${nm}<span class="sub">${s}</span></span></div>`).join("")}<div class="row" style="color:#15606B;font-weight:600"><span class="grow">See all 6 channels</span><span class="chev">›</span></div></div>`;
      const filt = `<div class="sec">Filters</div><div class="pcard"><div class="row"><span class="grow">Hide Shorts</span>${sw(true)}</div><div class="row"><span class="grow">Max video length</span><span class="val">20 min</span></div></div>`;
      const sec = `<div class="sec">Security</div><div class="pcard"><div class="row"><span class="grow">Change PIN</span><span class="chev">›</span></div></div>`;
      const about = `<div class="sec">About</div><div class="pcard"><div class="row"><span class="grow">About CozyScreen</span><span class="chev">›</span></div><div class="row" style="color:${"#1F6F7D"}">Privacy Policy</div><div class="row danger">Delete all CozyScreen data</div></div>`;
      return page(`<div class="header"><h1>Parent Settings</h1><span class="pill">Lock</span></div><div class="content">${land ? `<div class="cols"><div>${kids}${chans}</div><div>${filt}${sec}${about}</div></div>` : kids + chans + filt + sec + about}</div>`, "set");
    },

    pin: () => page(`<div class="pinwrap"><div class="pinhead">${ic.lock(INK, 40)}<h1>Enter your PIN</h1><p>Parent settings</p><div class="dots"><i class="f"></i><i class="f"></i><i></i><i></i></div>${land ? '<span class="forgot">Forgot PIN?</span>' : ""}</div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:26px"><div class="keys">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map((d, i) => d === "" ? `<span class="blank"></span>` : d === "del" ? `<span class="blank">${ic.del}</span>` : `<span class="${i === 4 ? "pressed" : ""}">${d}</span>`).join("")}</div>${land ? "" : '<span class="forgot">Forgot PIN?</span>'}</div></div>`, "set"),
  };

  document.body.innerHTML = (S[screen] || S.home)();
  document.title = screen;
})();
