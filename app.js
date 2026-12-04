/* Pokit – 간단 화면(큰글씨) 버전
 * 의존성 없는 바닐라 JS 단일 페이지 앱. 해시 라우팅(#/home 등)으로 화면을 전환합니다.
 */
(() => {
  "use strict";

  // ---------- icons ----------
  const I = {
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    chevD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    chat: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4.5c-6 0-10.5 3.9-10.5 8.8 0 2.6 1.3 4.9 3.4 6.5L6 24l5-2.3c1 .3 2 .4 3 .4 6 0 10.5-3.9 10.5-8.8S20 4.5 14 4.5Z" stroke-linejoin="round"/></svg>',
    more: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="14" r="11"/><circle cx="9" cy="14" r="1.3" fill="currentColor"/><circle cx="14" cy="14" r="1.3" fill="currentColor"/><circle cx="19" cy="14" r="1.3" fill="currentColor"/></svg>',
    dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
    cal: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="6" width="20" height="18" rx="3"/><path d="M4 11h20M9 3.5v5M19 3.5v5"/><g fill="currentColor" stroke="none"><circle cx="9" cy="15.5" r="1.2"/><circle cx="14" cy="15.5" r="1.2"/><circle cx="19" cy="15.5" r="1.2"/><circle cx="9" cy="20" r="1.2"/><circle cx="14" cy="20" r="1.2"/></g></svg>',
    heart: '<svg viewBox="0 0 24 24"><path fill="#e94444" d="M12 21s-8-5.3-8-11.2A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8 3.2C20 15.7 12 21 12 21Z"/></svg>',
    leaf: '<svg viewBox="0 0 24 24"><path fill="#2ea043" d="M20 4C9 4 4 9 4 15c0 1.5.4 3 1 4l1.5-1.5C8 13 12 10 16 9c-3.5 2-7 5.5-8.3 10.6 1 .3 2 .4 3.3.4 6 0 9-5 9-16Z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path fill="#f5b82e" d="M13 2 5 14h6l-1 8 8-12h-6l1-8Z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="#fff"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.7 1.2 2.6 2.5 3-1-3 0-6 0-8Z" stroke-linejoin="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5a1.5 1.5 0 0 1 1.5 1.5v.7A6.5 6.5 0 0 1 18.5 11v4l2 2.5v1H3.5v-1l2-2.5v-4A6.5 6.5 0 0 1 10.5 4.7V4A1.5 1.5 0 0 1 12 2.5ZM9.5 20h5a2.5 2.5 0 0 1-5 0Z"/></svg>',
    plusCircle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M12 7v10M7 12h10" stroke="#5bc4b9" stroke-width="2.6" stroke-linecap="round"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4.5 3.5L12 5l4.5 6.5L21 8l-2 10H5L3 8Z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5c3-1 6-1 8.5 1v14C9 18 6 18 3 19V5Zm18 0c-3-1-6-1-8.5 1v14c2.5-2 5.5-2 8.5-1V5Z"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.7 1.2 2.6 2.5 3-1-3 0-6 0-8Z" stroke-linejoin="round"/></svg>',
    album: '<svg viewBox="0 0 32 28" fill="none" stroke="#fff" stroke-width="2"><rect x="7" y="2" width="23" height="18" rx="2"/><path d="M3 7v18h22"/><path d="M10 17l5-5 4 4 3-3 5 4" stroke-linejoin="round"/><circle cx="23" cy="7.5" r="1.8"/></svg>',
    tabHome: '<svg viewBox="0 0 30 30" fill="none" stroke="#0b4f47" stroke-width="2"><path class="fillable" fill="none" d="M4 13.5 15 4l11 9.5V26H4V13.5Z" stroke-linejoin="round"/><path d="M12 26v-7h6v7" fill="#fff" stroke-linejoin="round"/></svg>',
    tabReport: '<svg viewBox="0 0 30 30" fill="none" stroke="#0b4f47" stroke-width="2"><rect class="fillable" fill="none" x="6" y="5" width="18" height="22" rx="3"/><rect x="11" y="3" width="8" height="4" rx="1.5" fill="#fff"/><path d="M10 12h1M14 12h6M10 17h1M14 17h6M10 22h1M14 22h6" stroke-linecap="round" stroke="currentColor"/></svg>',
    tabReward: '<svg viewBox="0 0 30 30" fill="none" stroke="#0b4f47" stroke-width="2"><path d="M9 3l3 8M21 3l-3 8M11 3h8" stroke-linejoin="round"/><circle class="fillable" fill="none" cx="15" cy="19" r="8"/><path d="m15 14.5 1.4 2.8 3 .4-2.2 2.1.5 3-2.7-1.4-2.7 1.4.5-3-2.2-2.1 3-.4 1.4-2.8Z" fill="#0b4f47" stroke="none"/></svg>',
    tabMe: '<svg viewBox="0 0 30 30" fill="none" stroke="#0b4f47" stroke-width="2"><circle class="fillable" fill="none" cx="15" cy="9.5" r="5"/><path class="fillable" fill="none" d="M5.5 26c0-5 4.3-8.5 9.5-8.5s9.5 3.5 9.5 8.5H5.5Z" stroke-linejoin="round"/></svg>',
  };
  const M = "assets/mascot.svg";

  // ---------- data & state ----------
  const FAMILY = [
    { id: "me", name: "나", mascot: true, bg: "#bfe5e1" },
    { id: "daughter", name: "딸", mascot: true, bg: "#f6dccb" },
    { id: "gd", name: "손녀", mascot: true, bg: "#f3d6e4" },
    { id: "sil", name: "사위", mascot: true, bg: "#d6e4f3" },
    { id: "ad", name: "오메가 3...", img: "assets/img/omega.jpg", ad: true },
  ];
  const DEFAULT_STATE = {
    seenAutoRoutine: false,
    routine: [
      { id: "r1", slot: "아침", label: "감기약 먹기", done: true },
      { id: "r2", slot: "점심", label: "비타민 먹기", done: true },
      { id: "r3", slot: "저녁", label: "고혈압 약 먹기", done: false },
    ],
    schedule: [
      { id: "s1", label: "건강검진 받기", done: true, star: true },
      { id: "s2", label: "비타민 먹기", done: true },
    ],
    common: [
      { id: "c1", label: "스트레칭 하기", done: true },
      { id: "c2", label: "한약 마시기", done: true },
    ],
    meals: [
      { id: "m1", slot: "아침", name: "루꼴라 샌드위치", when: "25.11.18 오전 9:05", memo: "따님이 만들어준 샌드위치! 존맛탱", img: "assets/img/sandwich.png", kcal: 478, macro: [50, 30, 20], g: ["59.75g", "35.85g", "10.62g"] },
      { id: "m2", slot: "점심", name: "김치볶음밥", when: "25.11.18 오후 12:34", memo: "오랜만에 만든 김치볶음밥!", img: "assets/img/kimchi-rice.png", kcal: 524, macro: [50, 37.6, 12.4], g: ["65.6g", "16.4g", "21.9g"] },
    ],
    todayMeals: { 아침: "샌드위치", 점심: "김치볶음밥", 저녁: "치킨", 간식: "" },
    weight: 50,
    goalWeight: 45,
    calMode: "week",
    monthOffset: 0,
    viewing: "me",
    selectedDay: 11,
    glucose: [
      { d: "12.02", v: 112 }, { d: "12.03", v: 156 }, { d: "12.04", v: 184 }, { d: "12.05", v: 126 },
      { d: "12.06", v: 144 }, { d: "12.07", v: 104 }, { d: "12.08", v: 70 }, { d: "12.09", v: 102 },
      { d: "12.10", v: 114 }, { d: "12.11", v: 88 },
    ],
    weights: [
      { d: "11.13", v: 53.2 }, { d: "11.20", v: 52.4 }, { d: "11.27", v: 51.6 }, { d: "12.04", v: 50.8 }, { d: "12.11", v: 50 },
    ],
    goals: [
      { id: "g1", label: "매일 약 챙겨 먹기", done: 23, total: 30 },
      { id: "g2", label: "하루 30분 걷기", done: 12, total: 30 },
      { id: "g3", label: "물 8잔 마시기", done: 30, total: 30 },
    ],
    notices: [
      { id: "n1", title: "다같이 운동하는 날 정해요!", date: "2025. 11. 30", rel: 3, by: "우리 딸", body: "이번 주 토요일 아침 9시에 공원에서 같이 걸어요. 편한 신발 챙겨 오세요!" },
      { id: "n2", title: "공지 확인하자 제발!!!!", date: "2025. 11. 20", rel: 1, by: "손주", body: "공지 올라오면 꼭 확인 버튼 눌러 주세요~" },
      { id: "n3", title: "잊지 말고 어플 사용하기!", date: "2025. 11. 10", rel: 2, by: "미정 엄마", body: "하루에 한 번은 루틴 체크하기로 약속해요." },
      { id: "n4", title: "건강검진 날짜 투표", date: "2025. 10. 30", rel: 5, by: "우리 딸", body: "12월 18일 또는 12월 20일 중에 골라 주세요." },
      { id: "n5", title: "온 가족 구충제 먹는 거 잊지말기", date: "2025. 09. 30", rel: 4, by: "나", body: "가을 구충제 다 같이 먹어요." },
      { id: "n6", title: "강아지 구충제 먹이는 거 잊지말기", date: "2025. 09. 30", rel: 0, by: "손주", body: "콩이 구충제도 잊지 마세요!" },
    ],
    sent: [
      { p: "daughter", t: "오늘 약은 잘 챙겨 먹었나요?", ago: "6분전" },
      { p: "grandson", t: "좋아요, 물 마셔요", ago: "16분전" },
      { p: "mom", t: "조금 나중에 할게요", ago: "46분전" },
      { p: "daughter", t: "오늘 약은 잘 챙겨 먹었나요?", ago: "한 시간전" },
      { p: "grandson", t: "할아버지 같이 물 마셔요", ago: "하루 전" },
    ],
    settings: { textScale: 1, notify: true },
  };
  const MEMBERS = {
    me: { name: "이용석", title: "용석님", note: "고혈압 주의.", mascot: true, bg: "#bfe5e1" },
    daughter: { name: "이은지", title: "은지님", note: "빈혈 주의.", mascot: true, bg: "#f6dccb", p: "daughter",
      routine: [["아침", "철분제 먹기", true], ["점심", "물 4잔 마시기", true], ["저녁", "30분 걷기", false]] },
    gd: { name: "김하늘", title: "하늘님", note: "건강 양호.", mascot: true, bg: "#f3d6e4", p: "gd",
      routine: [["아침", "유산균 먹기", true], ["저녁", "스트레칭 하기", false]] },
    sil: { name: "김민수", title: "민수님", note: "고지혈증 주의.", mascot: true, bg: "#d6e4f3", p: "grandson",
      routine: [["아침", "오메가3 먹기", false], ["점심", "계단 오르기", true], ["저녁", "금주하기", true]] },
  };
  const STORE_KEY = "pokit-simple-v1";
  let state = load();
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign(structuredClone(DEFAULT_STATE), JSON.parse(raw));
    } catch (_) { /* storage unavailable */ }
    return structuredClone(DEFAULT_STATE);
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) { /* ignore */ }
  }
  const uid = () => Math.random().toString(36).slice(2, 9);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- DOM helpers ----------
  let appEl = document.getElementById("app");
  const $tabbar = document.getElementById("tabbar");
  const $overlay = document.getElementById("overlay-root");
  const $toast = document.getElementById("toast");
  const $device = document.querySelector(".device");
  const go = (path) => { location.hash = "#/" + path; };
  const back = (fallback) => { if (history.length > 1) history.back(); else go(fallback || "home"); };

  let toastTimer;
  function toast(msg) {
    $toast.textContent = msg;
    $toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $toast.classList.remove("show"), 1800);
  }

  function closeOverlay() { $overlay.innerHTML = ""; }
  function overlay(html, { bottom = false, onMount } = {}) {
    $overlay.innerHTML = `<div class="scrim${bottom ? " bottom" : ""}" data-scrim>${html}</div>`;
    const scrim = $overlay.firstElementChild;
    scrim.addEventListener("click", (e) => { if (e.target === scrim) closeOverlay(); });
    if (onMount) onMount(scrim);
    const first = scrim.querySelector("button, input, textarea");
    if (first) first.focus({ preventScroll: true });
    return scrim;
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeOverlay(); });

  // 큰글씨 입력 팝업 (prompt 대체)
  function askInput({ title, value = "", unit = "", type = "text", placeholder = "" }) {
    return new Promise((resolve) => {
      let done = false;
      const finish = (v) => { if (done) return; done = true; closeOverlay(); resolve(v); };
      const sc = overlay(`
        <form class="dialog" role="dialog" aria-modal="true" aria-labelledby="in-t">
          <h3 id="in-t">${esc(title)}</h3>
          <div class="ask-field"><input name="v" type="${type}" ${type === "number" ? 'inputmode="decimal" step="0.1"' : ""} value="${esc(value)}" placeholder="${esc(placeholder)}" aria-label="${esc(title)}" />${unit ? `<span>${unit}</span>` : ""}</div>
          <div class="row">
            <button type="submit" class="btn btn-primary">확인</button>
            <button type="button" class="btn btn-gray" data-cancel>취소</button>
          </div>
        </form>`);
      const f = sc.querySelector("form");
      f.addEventListener("submit", (e) => { e.preventDefault(); finish(f.v.value.trim()); });
      sc.querySelector("[data-cancel]").onclick = () => finish(null);
      sc.addEventListener("click", (e) => { if (e.target === sc) finish(null); });
      f.v.focus(); f.v.select();
    });
  }
  function askConfirm(title, { yes = "예", no = "아니오" } = {}) {
    return new Promise((resolve) => {
      const sc = overlay(`
        <div class="dialog big" role="alertdialog" aria-modal="true" aria-labelledby="cf-t">
          <h3 id="cf-t">${title}</h3>
          <div class="row" style="margin-top:20px">
            <button class="btn btn-light" data-yes>${yes}</button>
            <button class="btn btn-primary" data-no>${no}</button>
          </div>
        </div>`);
      sc.querySelector("[data-yes]").onclick = () => { closeOverlay(); resolve(true); };
      sc.querySelector("[data-no]").onclick = () => { closeOverlay(); resolve(false); };
    });
  }
  const nowAgo = () => "방금 전";
  function sendAlert(p, t) {
    state.sent.unshift({ p, t, ago: nowAgo() }); save();
  }

  // 더보기(⋯) 메뉴 – 모든 화면으로 이동
  function menuSheet() {
    const links = [
      ["home", "일정 홈"], ["routine", "루틴 기록하기"], ["report", "분석 리포트"], ["meals", "식사 기록 보기"],
      ["camera", "식사 사진 찍기"], ["glucose", "혈당 기록"], ["weight", "체중 기록"], ["alerts", "알림"],
      ["notice", "가족 공지"], ["tokit", "토킷 키우기"], ["challenge", "챌린지 현황"], ["contrib", "챌린지 기여도"], ["me", "개인 설정"],
    ];
    overlay(`
      <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="mn-t">
        <div class="grabber"></div>
        <h3 id="mn-t">전체 메뉴</h3>
        <div class="menu-grid">${links.map(([k, l]) => `<a href="#/${k}" class="menu-item">${l}</a>`).join("")}</div>
      </div>`, { bottom: true, onMount(sc) { sc.addEventListener("click", (e) => { if (e.target.closest(".menu-item")) setTimeout(closeOverlay, 0); }); } });
  }

  // ---------- shared fragments ----------
  const topbar = (extra = "") => `
    <header class="topbar">
      <a class="logo" href="#/home" aria-label="홈"><img src="${M}" alt="" /></a>
      <div class="top-actions">
        ${extra}
        <a class="icon-btn" href="#/alerts" aria-label="알림">${I.chat}<span class="dot"></span></a>
        <button class="icon-btn" data-act="menu" aria-label="더보기">${I.more}</button>
      </div>
    </header>`;

  const familyRow = () => `
    <div class="family" role="group" aria-label="가족">
      ${FAMILY.map((f, i) => `
        <button class="member" aria-label="${f.name}" aria-pressed="${f.id === state.viewing}" data-member="${f.id}">
          <span class="ph">
            ${f.mascot ? `<img class="mascot" src="${M}" alt="" style="background:${f.bg}" />` : `<img src="${f.img}" alt="" style="${f.crop ? `object-position:50% 0;transform:scale(${f.z});transform-origin:${f.crop}` : ""}" />`}
          </span>
          ${f.ad ? '<span class="ad-tag">AD</span>' : ""}
          <span class="name">${f.name}</span>
        </button>`).join("")}
    </div>`;

  const backbar = (title, fallback) => `
    <div class="backbar"><button data-back="${fallback || "home"}" aria-label="뒤로">${I.chevL}<span>${title}</span></button></div>`;

  function renderTabbar(active) {
    if (!active) { $tabbar.hidden = true; return; }
    $tabbar.hidden = false;
    const tabs = [
      ["home", "일정", I.tabHome], ["report", "분석", I.tabReport],
      ["reward", "보상", I.tabReward], ["me", "개인", I.tabMe],
    ];
    $tabbar.innerHTML = `
      <div class="tabs">
        ${tabs.map(([k, l, ic]) => `<a class="tab" href="#/${k}" ${k === active ? 'aria-current="page"' : ""}>${ic}<span>${l}</span></a>`).join("")}
      </div>
      <a class="ad" href="#/ad"><span class="pill-ad">광고</span><b>힘쑥쑥 영양제</b><span>피곤한 오늘! 오메가 3로 지치지 않는 힘을...</span></a>`;
  }

  // ---------- screens ----------
  const screens = {};

  // 홈 (일정)
  screens.home = () => {
    const todo = (item, listKey) => `
      <div class="todo ${item.done ? "done" : ""}" data-id="${item.id}" data-list="${listKey}">
        <button class="check ${item.done ? "on" : ""}" data-toggle aria-label="${esc(item.label)} 완료 표시" aria-pressed="${item.done}">${I.check}</button>
        <button class="label" data-toggle>${esc(item.label)}${item.star ? '<span class="star" aria-label="중요">⭐</span>' : ""}</button>
        <button class="more" data-sheet aria-label="${esc(item.label)} 메뉴">${I.chevD}</button>
      </div>`;
    const slots = ["아침", "점심", "저녁"];
    const who = MEMBERS[state.viewing] || MEMBERS.me;
    const isMe = state.viewing === "me";
    const otherRoutine = () => `
      ${slots.map((s) => {
        const items = (who.routine || []).filter((r) => r[0] === s);
        return items.length ? `<div class="slot-label">${s}</div>${items.map(([, l, d]) => `
          <div class="todo ${d ? "done" : ""}"><span class="check ${d ? "on" : ""}">${I.check}</span><span class="label">${esc(l)}</span></div>`).join("")}` : "";
      }).join("")}
      <div style="padding:10px 16px 0"><button class="btn btn-primary" data-cheer style="width:100%">${esc(who.title)}께 응원 알림 보내기</button></div>`;
    return {
      tab: "home",
      html: `
        ${topbar()}
        ${familyRow()}
        <section class="profile-card">
          <div class="avatar">${who.mascot ? `<img src="${M}" alt="" style="transform:none;object-fit:contain;padding:22px;background:${who.bg}" />` : `<img src="${who.img}" alt="${esc(who.name)}님 사진" style="transform:scale(${who.z});transform-origin:${who.pos}" />`}</div>
          <div><h2>${esc(who.name)}</h2><p>${esc(who.note)}</p></div>
        </section>
        <div class="two-btns">
          <a class="btn btn-mint" href="#/notice">가족 공지</a>
          <a class="btn btn-mint" href="#/challenge">챌린지 현황</a>
        </div>
        ${calendar()}
        <div class="divider"></div>
        <h2 class="section-title">${esc(who.title)} 루틴</h2>
        ${isMe ? "" : otherRoutine()}
        ${!isMe ? "" : slots.map((s) => {
          const items = state.routine.filter((r) => r.slot === s);
          return items.length ? `<div class="slot-label">${s}</div>${items.map((r) => todo(r, "routine")).join("")}` : "";
        }).join("")}
        ${isMe ? `<div style="padding:4px 16px 0"><a class="btn btn-light" href="#/routine" style="min-height:52px;font-size:20px">+ 루틴 추가하기</a></div>` : ""}
        <div class="divider"></div>
        ${isMe ? "" : '<div style="display:none">'}
        <div class="group-head">일정 추가하기<button class="add" data-add="schedule" aria-label="일정 추가">${I.plus}</button></div>
        <div data-listbox="schedule">${state.schedule.map((r) => todo(r, "schedule")).join("")}</div>
        ${isMe ? "" : "</div>"}
        <div class="group-head">공통<button class="add" data-add="common" aria-label="공통 일정 추가">${I.plus}</button></div>
        <div data-listbox="common">${state.common.map((r) => todo(r, "common")).join("")}</div>
      `,
      mount(root) {
        if (!state.seenAutoRoutine) {
          state.seenAutoRoutine = true; save();
          setTimeout(() => overlay(`
            <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="ar-t">
              <h3 id="ar-t">복약 루틴 자동 등록</h3>
              <p>건강정보고속도로에서 불러온<br/>정보를 토대로 복약 루틴을<br/>설정하시겠습니까?</p>
              <div class="row">
                <button class="btn btn-primary" data-yes>예</button>
                <button class="btn btn-gray" data-no>아니요</button>
              </div>
            </div>`, { onMount(s) {
              s.querySelector("[data-yes]").onclick = () => { closeOverlay(); toast("복약 루틴이 등록되었어요"); };
              s.querySelector("[data-no]").onclick = closeOverlay;
            } }), 250);
        }
        root.addEventListener("click", (e) => {
          if (e.target.closest("[data-cheer]")) {
            sendAlert(who.p, "오늘도 화이팅! 루틴 꼭 챙겨요 💪");
            toast(`${who.title}께 응원 알림을 보냈어요`);
            return;
          }
          const day = e.target.closest("[data-day]");
          if (day) { state.selectedDay = +day.dataset.day; save(); rerender(); return; }
          const t = e.target.closest("[data-toggle],[data-sheet],[data-add],[data-cal]");
          if (!t) return;
          if (t.dataset.cal) return onCal(t.dataset.cal);
          if (t.dataset.add) return addInput(t.dataset.add, root);
          const row = t.closest(".todo");
          const list = state[row.dataset.list];
          const item = list.find((x) => x.id === row.dataset.id);
          if (t.hasAttribute("data-toggle")) {
            item.done = !item.done; save(); rerender();
          } else {
            itemSheet(row.dataset.list, item);
          }
        });
      },
    };
  };

  function calendar() {
    const base = new Date(2025, 11 + state.monthOffset, 1);
    const y = base.getFullYear(), m = base.getMonth();
    const today = new Date(2025, 11, 11);
    const head = `
      <div class="cal-head">
        <button class="mode-btn ${state.calMode === "week" ? "on" : ""}" data-cal="week" aria-pressed="${state.calMode === "week"}">주</button>
        <div class="month-nav">
          <button data-cal="prev" aria-label="이전 달">${I.chevL}</button>
          <span>${y}년 ${m + 1}월</span>
          <button data-cal="next" aria-label="다음 달">${I.chevR}</button>
        </div>
        <button class="mode-btn ${state.calMode === "month" ? "on" : ""}" data-cal="month" aria-pressed="${state.calMode === "month"}">월</button>
      </div>
      <div class="stats"><span>${I.heart}8</span><span>${I.leaf}7</span><span>${I.bolt}10</span></div>`;
    if (state.calMode === "week") {
      const days = [["화", 9, 40], ["수", 10, 70], ["목", 11, -1], ["금", 12, 0], ["토", 13, 0]];
      return head + `
        <div class="week">
          ${days.map(([d, n, p]) => `
            <button class="day ${p === -1 ? "today" : ""} ${state.selectedDay === n ? "sel" : ""}" data-day="${n}" aria-label="12월 ${n}일" aria-pressed="${state.selectedDay === n}">
              <div class="dow ${d === "토" ? "sat" : ""}">${d}</div>
              ${p === -1 ? `<div class="pie"><img src="assets/mascot-teal.svg" alt="오늘" /></div>` : `<div class="pie ${p === 0 ? "none" : ""}" style="--p:${p}"></div>`}
              <div class="num" ${d === "토" ? 'style="color:#3477d6"' : ""}>${n}</div>
            </button>`).join("")}
        </div>`;
    }
    const first = new Date(y, m, 1).getDay();
    const len = new Date(y, m + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < first; i++) cells.push("<span></span>");
    for (let d = 1; d <= len; d++) {
      const dow = (first + d - 1) % 7;
      const isToday = y === today.getFullYear() && m === today.getMonth() && d === today.getDate();
      const star = y === 2025 && m === 11 && d === 18;
      const sel = y === 2025 && m === 11 && d === state.selectedDay && !isToday;
      cells.push(`<button class="d ${isToday ? "today" : ""} ${sel ? "sel" : ""} ${star ? "star" : ""} ${dow === 0 ? "sun" : dow === 6 ? "sat" : ""}" ${y === 2025 && m === 11 ? `data-day="${d}"` : ""}>${d}</button>`);
    }
    return head + `
      <div class="month-grid">
        ${["일", "월", "화", "수", "목", "금", "토"].map((d) => `<span class="dow">${d}</span>`).join("")}
        ${cells.join("")}
      </div>`;
  }
  function onCal(k) {
    if (k === "week" || k === "month") state.calMode = k;
    if (k === "prev") { state.monthOffset--; state.calMode = "month"; }
    if (k === "next") { state.monthOffset++; state.calMode = "month"; }
    save(); rerender();
  }

  function addInput(listKey, root) {
    const box = root.querySelector(`[data-listbox="${listKey}"]`);
    if (box.querySelector("input")) { box.querySelector("input").focus(); return; }
    const row = document.createElement("div");
    row.className = "todo";
    row.innerHTML = `<span class="check"></span><input placeholder="할 일을 입력해주세요." aria-label="새 할 일" enterkeyhint="done" />`;
    box.appendChild(row);
    const input = row.querySelector("input");
    input.focus();
    row.scrollIntoView({ block: "center", behavior: "smooth" });
    const commit = () => {
      const v = input.value.trim();
      if (v) { state[listKey].push({ id: uid(), label: v, done: false }); save(); toast("일정을 추가했어요"); }
      rerender();
    };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) commit(); if (e.key === "Escape") rerender(); });
    input.addEventListener("blur", () => setTimeout(commit, 0), { once: true });
  }

  function itemSheet(listKey, item) {
    overlay(`
      <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t">
        <div class="grabber"></div>
        <h3 id="sh-t">${esc(item.label)}</h3>
        <div class="row">
          <button class="btn btn-light" data-a="edit">수정하기</button>
          <button class="btn btn-primary" data-a="delete">삭제하기</button>
        </div>
        <button class="sheet-opt" data-a="star"><span class="ic">${I.star}</span>${item.star ? "중요 일정 해제하기" : "중요 일정 등록하기"}</button>
        <button class="sheet-opt" data-a="routine"><span class="ic" style="color:#fff">${I.clock}</span>루틴 등록하기</button>
        <button class="sheet-opt" data-a="common"><span class="ic">${I.flame}</span>가족 공통 일정 등록하기</button>
      </div>`, { bottom: true, onMount(s) {
        s.addEventListener("click", (e) => {
          const a = e.target.closest("[data-a]")?.dataset.a;
          if (!a) return;
          const list = state[listKey];
          if (a === "edit") {
            askInput({ title: "일정 이름 수정", value: item.label }).then((v) => {
              if (v) { item.label = v; save(); toast("수정했어요"); }
              rerender();
            });
          } else if (a === "delete") {
            confirmDelete(listKey, item);
          } else if (a === "star") {
            item.star = !item.star; save(); closeOverlay(); rerender();
            toast(item.star ? "중요 일정으로 등록했어요" : "중요 일정을 해제했어요");
          } else if (a === "routine") {
            closeOverlay(); go("routine?label=" + encodeURIComponent(item.label));
          } else if (a === "common") {
            if (listKey !== "common") {
              list.splice(list.indexOf(item), 1);
              state.common.push(item); save();
            }
            closeOverlay(); rerender(); toast("가족 공통 일정으로 등록했어요");
          }
        });
      } });
  }

  function confirmDelete(listKey, item) {
    overlay(`
      <div class="dialog big" role="alertdialog" aria-modal="true" aria-labelledby="del-t">
        <h3 id="del-t"><em>${esc(item.label)}</em><br/>삭제하시겠습니까?</h3>
        <div class="row" style="margin-top:20px">
          <button class="btn btn-light" data-yes>예</button>
          <button class="btn btn-primary" data-no>아니오</button>
        </div>
      </div>`, { onMount(s) {
        s.querySelector("[data-yes]").onclick = () => {
          const list = state[listKey];
          list.splice(list.indexOf(item), 1); save();
          closeOverlay(); rerender(); toast("삭제했어요");
        };
        s.querySelector("[data-no]").onclick = closeOverlay;
      } });
  }

  // 루틴 기록하기
  screens.routine = (q) => ({
    tab: null,
    html: `
      <div class="formbar">
        <button class="back" data-back="home" aria-label="뒤로">${I.chevL}</button>
        <h1>루틴 기록하기</h1>
        <button class="done" data-save>완료</button>
      </div>
      <div class="task-input">${I.clock}<input id="rt-label" placeholder="할 일을 입력해주세요." value="${esc(q.get("label") || "")}" aria-label="할 일" /></div>
      <button class="field" data-pick="start">시작한 날짜<span class="v"><span data-v>없음</span>${I.chevR}</span></button>
      <button class="field" data-pick="end">종료할 날짜<span class="v"><span data-v>없음</span>${I.chevR}</span></button>
      <button class="field gap" data-pick="repeat">반복<span class="v"><span data-v>매일</span>${I.chevR}</span></button>
      <button class="field gap" data-pick="time">시간<span class="v"><span data-v>없음</span>${I.chevR}</span></button>
      <div class="switch-row">자동으로 루틴 일정 등록<button class="switch" role="switch" aria-checked="true" aria-label="자동으로 루틴 일정 등록"></button></div>
    `,
    mount(root) {
      const repeats = ["매일", "평일", "주말", "매주", "없음"];
      const slots = ["없음", "아침", "점심", "저녁"];
      root.addEventListener("click", (e) => {
        const sw = e.target.closest(".switch");
        if (sw) { sw.setAttribute("aria-checked", sw.getAttribute("aria-checked") !== "true"); return; }
        const p = e.target.closest("[data-pick]");
        if (p) {
          const v = p.querySelector("[data-v]");
          const k = p.dataset.pick;
          if (k === "repeat") v.textContent = repeats[(repeats.indexOf(v.textContent) + 1) % repeats.length];
          else if (k === "time") v.textContent = slots[(slots.indexOf(v.textContent) + 1) % slots.length];
          else {
            const d = new Date(2025, 11, k === "start" ? 11 : 31);
            v.textContent = v.textContent === "없음" ? `${String(d.getFullYear()).slice(2)}.${d.getMonth() + 1}.${d.getDate()}` : "없음";
          }
          return;
        }
        if (e.target.closest("[data-save]")) {
          const label = root.querySelector("#rt-label").value.trim();
          if (!label) { toast("할 일을 입력해주세요"); root.querySelector("#rt-label").focus(); return; }
          const time = root.querySelector('[data-pick="time"] [data-v]').textContent;
          state.routine.push({ id: uid(), slot: time === "없음" ? "아침" : time, label, done: false });
          save(); toast("루틴을 등록했어요"); go("home");
        }
      });
    },
  });

  // 분석 (리포트)
  screens.report = () => {
    const bars = state.glucose.slice(-10).map((g) => Math.min(100, Math.round(g.v / 2)));
    const tm = state.todayMeals;
    return {
      tab: "report",
      html: `
        ${topbar(`<button class="icon-btn" data-act="calendar" aria-label="달력">${I.cal}</button>`)}
        ${familyRow()}
        <a class="r-head" href="#/meals">오늘의 식사 ${I.chevR}</a>
        <section class="r-card">
          <a class="meals-grid" href="#/meals">
            ${["아침", "점심", "저녁", "간식"].map((k) => `<span><img src="assets/mascot-teal.svg" alt="" />${k}: ${esc(tm[k] || "")}</span>`).join("")}
          </a>
          <a class="btn btn-mint" href="#/camera" style="min-height:48px;font-size:21px;border-radius:24px;font-weight:500;background:linear-gradient(110deg,#a9dfd8,#e0f3e7)">식사 기록하기</a>
        </section>
        <a class="r-head" href="#/glucose" style="margin-top:28px">혈당 기록 ${I.chevR}</a>
        <a class="r-card" href="#/glucose" style="display:block" aria-label="혈당 기록 막대그래프, 자세히 보기">
          <div class="bars">${bars.map((b) => `<div style="height:${b}%"></div>`).join("")}</div>
        </a>
        <a class="r-head" href="#/weight" style="margin-top:28px">체중 기록 ${I.chevR}</a>
        <section class="r-card" style="padding:10px 10px 0">
          <div class="weight-row"><span>현재 체중: <b data-w>${state.weight}</b>Kg</span><span>목표 체중: ${state.goalWeight}Kg</span></div>
          <button class="btn btn-primary" data-act="weight" style="width:100%;font-size:21px;font-weight:500;border-radius:24px;min-height:48px;margin-bottom:-12px;position:relative;top:0">체중 기록하기</button>
        </section>
        <div style="height:30px"></div>
      `,
      mount(root) {
        root.addEventListener("click", (e) => {
          const a = e.target.closest("[data-act]")?.dataset.act;
          if (a === "weight") { e.preventDefault(); recordWeight(); }
          else if (a === "calendar") { e.preventDefault(); go("meals"); }
        });
      },
    };
  };

  // 식사 기록 목록
  screens.meals = () => ({
    tab: null,
    html: `
      ${backbar("식사 기록", "report")}
      ${state.meals.length ? "" : '<p class="empty">아직 기록한 식사가 없어요.</p>'}
      ${state.meals.map((m) => `
        <article class="meal-card">
          <div class="top">${m.slot}<button data-del="${m.id}">삭제하기</button></div>
          <div class="photo"><img src="${m.img}" alt="${esc(m.name)}" /></div>
          <h3>${esc(m.name)}</h3>
          <div class="when">${m.when}</div>
          <div class="memo">${esc(m.memo || "")}</div>
          <div class="kcal"><span>총 섭취 열량</span><span>${m.kcal} 칼로리</span></div>
          <div class="macro-bar">${m.macro.map((p) => `<i style="width:${p}%"></i>`).join("")}</div>
          <div class="macro"><span style="--c:var(--teal-700)">탄수화물(${m.macro[0]}%)</span><b>${m.g[0]}</b></div>
          <div class="macro"><span style="--c:var(--teal-500)">단백질 (${m.macro[1]}%)</span><b>${m.g[1]}</b></div>
          <div class="macro"><span style="--c:var(--teal-200)">지방 (${m.macro[2]}%)</span><b>${m.g[2]}</b></div>
        </article>`).join("")}
      <div class="save-wrap"><a class="btn btn-primary" href="#/camera">식사 기록하기</a></div>
    `,
    mount(root) {
      root.addEventListener("click", (e) => {
        const id = e.target.closest("[data-del]")?.dataset.del;
        if (!id) return;
        askConfirm("이 식사 기록을<br/>삭제하시겠습니까?").then((ok) => {
          if (ok) { state.meals = state.meals.filter((m) => m.id !== id); save(); rerender(); toast("삭제했어요"); }
        });
      });
    },
  });

  // 촬영
  screens.camera = () => ({
    tab: null,
    dark: true,
    html: `
      <div class="camera">
        <button class="close" data-back="report" aria-label="닫기">${I.close}</button>
        <div class="view"><img src="assets/img/pasta.png" alt="카메라 미리보기" /></div>
        <div class="controls">
          <label class="album" style="cursor:pointer">${I.album}<span>앨범</span><input type="file" accept="image/*" hidden data-file /></label>
          <button class="shutter" data-shoot aria-label="촬영"></button>
          <span></span>
        </div>
      </div>`,
    mount(root) {
      root.querySelector("[data-shoot]").onclick = () => { pendingPhoto = "assets/img/pasta.png"; go("meal-new"); };
      root.querySelector("[data-file]").onchange = (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => { pendingPhoto = r.result; go("meal-new"); };
        r.readAsDataURL(f);
      };
    },
  });
  let pendingPhoto = "assets/img/pasta.png";

  // 촬영 후 식사 기록
  screens["meal-new"] = () => {
    const slots = ["아침", "점심", "저녁", "간식"];
    return {
      tab: null,
      html: `
        ${backbar("식사 기록", "report")}
        <div class="seg" role="group" aria-label="식사 시간대">
          ${slots.map((s) => `<button aria-pressed="${s === "점심"}" data-slot="${s}">${s}</button>`).join("")}
        </div>
        <div class="dt">
          <label>날짜<input value="25.11.26" aria-label="날짜" /></label>
          <label>시간<input value="오후 1:10" aria-label="시간" /></label>
        </div>
        <div class="meal-photo"><img src="${pendingPhoto}" alt="촬영한 음식 사진" /></div>
        <div class="food-chip"><b data-food>클래식 까르보나라</b><small>550 칼로리</small><button data-clear aria-label="음식 이름 지우기">${I.close}</button></div>
        <div class="memo-box"><textarea placeholder="메모를 입력해보세요." aria-label="메모"></textarea></div>
        <div class="save-wrap"><button class="btn btn-primary" data-save>기록 저장하기</button></div>
      `,
      mount(root) {
        let slot = "점심";
        root.addEventListener("click", (e) => {
          const s = e.target.closest("[data-slot]");
          if (s) {
            slot = s.dataset.slot;
            root.querySelectorAll("[data-slot]").forEach((b) => b.setAttribute("aria-pressed", b === s));
            return;
          }
          if (e.target.closest("[data-clear]")) {
            askInput({ title: "음식 이름 입력", value: root.querySelector("[data-food]").textContent }).then((v) => {
              if (v) root.querySelector("[data-food]").textContent = v;
            });
            return;
          }
          if (e.target.closest("[data-save]")) {
            const name = root.querySelector("[data-food]").textContent;
            const memo = root.querySelector("textarea").value.trim();
            const [date, time] = [...root.querySelectorAll(".dt input")].map((i) => i.value);
            overlay(`
              <div class="sheet done-sheet" role="dialog" aria-modal="true" aria-labelledby="dn-t">
                <div class="grabber" style="background:var(--teal-200)"></div>
                <h2 id="dn-t">입력 완료!</h2>
                <div class="slot">${slot}</div>
                <div class="food">${esc(name)} | 550 칼로리</div>
                <div class="macro-bar"><i style="width:50%"></i><i style="width:33%"></i><i style="width:17%"></i></div>
                <div class="legend"><span style="--c:var(--teal-700)">탄수화물</span><span style="--c:var(--teal-500)">단백질</span><span style="--c:var(--teal-200)">지방</span></div>
                <h4>예상 혈당 반응</h4>
                <div class="bg-grid">
                  <div>식전<b>80</b><small>mg/dL</small></div>
                  <div>예상 최고점<b>145</b><small>mg/dL</small></div>
                  <div>2시간 예상<b>127</b><small>mg/dL</small></div>
                </div>
                <button class="btn btn-primary" data-ok>확인</button>
              </div>`, { bottom: true, onMount(sc) {
                sc.querySelector("[data-ok]").onclick = () => {
                  state.meals.unshift({
                    id: uid(), slot, name, memo, img: pendingPhoto.startsWith("data:") ? "assets/img/pasta.png" : pendingPhoto,
                    when: `${date} ${time}`, kcal: 550, macro: [50, 33, 17], g: ["68.8g", "45.4g", "10.4g"],
                  });
                  state.todayMeals[slot] = name;
                  save(); closeOverlay(); go("meals");
                };
              } });
          }
        });
      },
    };
  };

  // 알림
  screens.alerts = () => ({
    tab: "home",
    html: `
      ${backbar("알림", "home")}
      <div class="tiles">
        <a class="tile alert-tile" href="#/alerts-sent">
          <img class="ml" src="${M}" alt="" /><span class="bell">${I.bell}</span>
          <span class="arrows">${I.chevR.repeat(4)}</span>
          <img class="mr" src="${M}" alt="" />
          <span class="t">보낸 알람 확인</span><small>가족들에게 보낸 알람을 확인 할 수 있어요.</small>
        </a>
        <a class="tile alert-tile" href="#/alerts-received">
          <img class="ml" src="${M}" alt="" /><span class="bell">${I.bell}</span>
          <span class="arrows">${I.chevL.repeat(4)}</span>
          <img class="mr" src="${M}" alt="" />
          <span class="t">받은 알람 확인</span><small>가족들에게 받은 알람을 확인 할 수 있어요.</small>
        </a>
      </div>`,
  });

  const PEOPLE = {
    daughter: { name: "우리 딸", badge: "🎓" },
    grandson: { name: "손주", badge: "⚡" },
    mom: { name: "미정 엄마", badge: "📖" },
    me: { name: "나", badge: "🌸" },
    gd: { name: "예쁜 손녀", badge: "🎀" },
  };
  const avatar = (p) => `<span class="av"><img src="${M}" alt="" /><span class="badge">${PEOPLE[p].badge}</span></span>`;

  function alertList(kind) {
    const sent = kind === "sent";
    const data = sent
      ? state.sent.map((x) => [x.p, x.t, x.ago])
      : [["daughter", "아버지, 혈압약 드셨어요?", "3분전"], ["grandson", "할아버지 오늘 산책 가요!", "20분전"], ["mom", "저녁은 꼭 챙겨 드세요", "1시간전"], ["gd", "할아버지 사랑해요 💚", "어제"]];
    return {
      tab: "home",
      html: `
        ${backbar(sent ? "보낸 알림" : "받은 알림", "alerts")}
        <div class="banner">
          <div><h2>${sent ? "보낸" : "받은"} 알람 확인</h2><small>가족들에게 ${sent ? "보낸" : "받은"} 알람을 확인 할 수 있어요.</small></div>
          <img class="bm" src="${M}" alt="" />
        </div>
        ${data.map(([p, txt, ago]) => `
          <button class="msg" data-reply="${PEOPLE[p].name}" data-p="${p}">
            ${avatar(p)}
            <span class="body"><h3>${PEOPLE[p].name}</h3><p>${esc(txt)}</p></span>
            <span class="ago">${ago}</span>
          </button>`).join("")}
      `,
      mount(root) {
        root.addEventListener("click", (e) => {
          const b = e.target.closest("[data-reply]");
          if (!b) return;
          overlay(`
            <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="rp-t">
              <h3 id="rp-t">${esc(b.dataset.reply)}에게 ${sent ? "다시 보내기" : "답장"}</h3>
              <p>보낼 말을 골라주세요.</p>
              <div style="display:grid;gap:8px">
                ${(sent ? ["오늘 약은 잘 챙겨 먹었나요?", "같이 물 마셔요", "오늘도 화이팅!"] : ["좋아요! 👍", "지금 할게요", "조금 나중에 할게요"]).map((t) => `<button class="btn btn-light" data-q="${t}" style="font-size:19px">${t}</button>`).join("")}
                <button class="btn btn-gray" data-q="" style="font-size:19px">닫기</button>
              </div>
            </div>`, { onMount(s) {
              s.addEventListener("click", (ev) => {
                const q = ev.target.closest("[data-q]");
                if (!q) return;
                closeOverlay();
                if (!q.dataset.q) return;
                sendAlert(b.dataset.p, q.dataset.q);
                toast("알림을 보냈어요");
                if (sent) rerender();
                else setTimeout(() => go("alerts-sent"), 600);
              });
            } });
        });
      },
    };
  }
  screens["alerts-sent"] = () => alertList("sent");
  screens["alerts-received"] = () => alertList("received");

  // 보상 (리워드 메인)
  screens.reward = () => ({
    tab: "reward",
    html: `
      <h1 class="page-title">리워드</h1>
      <div class="tiles">
        <a class="tile" href="#/notice"><img class="m" src="${M}" alt="" /><span class="acc">${I.bell}</span>가족 공지</a>
        <a class="tile tall" href="#/tokit">
          <span style="position:relative;z-index:1">토킷 키우기</span>
          <span class="hill"></span>
          <span class="bottle">🍼</span><span class="sprout">🌱</span>
          <img class="tokit" src="assets/tokit.svg" alt="토킷 캐릭터" />
        </a>
        <a class="tile" href="#/challenge"><img class="m" src="${M}" alt="" /><span class="acc">${I.plusCircle}</span>챌린지 현황</a>
        <a class="tile" href="#/contrib"><img class="m" src="${M}" alt="" /><span class="acc">${I.crown}</span>챌린지 기여도</a>
      </div>`,
  });

  // 3.1 가족 공지
  screens.notice = () => ({
    tab: "reward",
    html: `
      ${backbar("가족 공지", "reward")}
      <div class="banner center"><img class="bm" src="${M}" alt="" /><span class="acc">${I.bell}</span>가족 공지</div>
      <div class="search"><input type="search" placeholder="검색어를 입력하세요" aria-label="공지 검색" /></div>
      <div class="sort" role="group" aria-label="정렬">
        <button aria-pressed="true" data-sort="new">최신 순</button>
        <button aria-pressed="false" data-sort="rel">정확도 순</button>
      </div>
      <div data-list></div>
      <div class="save-wrap" style="padding-top:16px"><a class="btn btn-primary" href="#/notice-new">+ 공지 쓰기</a></div>`,
    mount(root) {
      let sort = "new", q = "";
      const list = root.querySelector("[data-list]");
      const draw = () => {
        let items = state.notices.filter((n) => n.title.includes(q) || n.body.includes(q));
        if (sort === "rel") items = [...items].sort((a, b) => b.rel - a.rel);
        list.innerHTML = items.length
          ? items.map((n) => `<a class="notice" href="#/notice-view?id=${n.id}"><h3>${esc(n.title)}</h3><time>${n.date}</time></a>`).join("")
          : '<p class="empty">검색 결과가 없어요.</p>';
      };
      draw();
      root.querySelector("input").addEventListener("input", (e) => { q = e.target.value.trim(); draw(); });
      root.querySelectorAll("[data-sort]").forEach((b) => b.addEventListener("click", () => {
        sort = b.dataset.sort;
        root.querySelectorAll("[data-sort]").forEach((x) => x.setAttribute("aria-pressed", x === b));
        draw();
      }));
    },
  });

  // 3.2 프로필(나의 기여도) – 토킷 키우기
  screens.tokit = () => ({
    tab: "reward",
    html: `
      ${backbar("프로필(나의 기여도)", "reward")}
      <div class="tiles">
        <div class="tile tall sky" style="border-radius:16px">
          <span style="position:relative;z-index:1">토킷 키우기</span>
          <span class="cloud" style="width:66px;height:26px;left:16px;top:110px"></span>
          <span class="cloud" style="width:64px;height:26px;right:24px;top:72px"></span>
          <span class="cloud" style="width:44px;height:18px;right:16px;top:140px"></span>
          <span class="sun" style="left:70px;top:84px"></span>
          <span class="hill"></span>
          <span class="bottle">🍼</span><span class="sprout">🌱</span>
          <img class="tokit" src="assets/tokit.svg" alt="토킷 캐릭터" />
        </div>
        <a class="tile dark" href="#/goal"><img class="m" src="${M}" alt="" /><span class="acc">${I.book}</span>목표 수정</a>
        <a class="tile dark" href="#/achieve"><img class="m" src="${M}" alt="" /><span class="acc">${I.drop}</span>달성 목표 확인</a>
      </div>`,
  });

  // 3.3 챌린지 현황
  screens.challenge = () => ({
    tab: "reward",
    html: `
      ${backbar("챌린지 현황", "reward")}
      <div class="banner center"><img class="bm" src="${M}" alt="" /><span class="acc" style="color:var(--teal-200)">${I.plusCircle}</span>챌린지 현황</div>
      <a class="ch-card" href="#/achieve" style="display:block">
        <h3>꾸준히 챌린지</h3>
        <dl><dt>목표</dt><dd>매일 약 챙겨 먹기</dd><dt>난이도</dt><dd>★★☆</dd><dt>달성 시</dt><dd>토킷 먹이 3개</dd></dl>
        <img src="assets/challenge1.svg" alt="" />
      </a>
      <a class="ch-card" href="#/contrib" style="display:block">
        <h3>꾸준히 챌린지</h3>
        <dl><dt>목표</dt><dd>하루 30분 걷기</dd><dt>난이도</dt><dd>★★★</dd><dt>달성 시</dt><dd>트로피 배지</dd></dl>
        <img src="assets/challenge2.svg" alt="" />
      </a>`,
  });

  // 3.4 챌린지 기여도
  screens.contrib = () => {
    const rank = [["daughter", 92], ["grandson", 85], ["mom", 60], ["me", 40], ["gd", 25]];
    return {
      tab: "reward",
      html: `
        ${backbar("챌린지 기여도", "reward")}
        <div class="banner center"><img class="bm" src="${M}" alt="" /><span class="acc">${I.crown}</span>챌린지 기여도</div>
        ${rank.map(([p, pct], i) => `
          <div class="msg">
            ${avatar(p)}
            <span class="body"><h3>${i + 1}등 ${PEOPLE[p].name}</h3><div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div></span>
            <button class="dots" data-cheer="${p}" aria-label="${PEOPLE[p].name}에게 응원 보내기">···</button><span class="pct">${pct}%</span>
          </div>`).join("")}
        <div style="height:20px"></div>`,
      mount(root) {
        root.addEventListener("click", (e) => {
          const b = e.target.closest("[data-cheer]");
          if (!b || b.dataset.cheer === "me") return;
          const name = PEOPLE[b.dataset.cheer].name;
          askConfirm(`<em>${esc(name)}</em>에게<br/>응원을 보낼까요?`, { yes: "보내기", no: "취소" }).then((ok) => {
            if (ok) { sendAlert(b.dataset.cheer, "챌린지 응원해요! 👏"); toast("응원을 보냈어요"); }
          });
        });
      },
    };
  };

  // 개인
  screens.me = () => {
    const me = MEMBERS.me;
    const sc = state.settings;
    const scales = [[1, "보통"], [1.08, "크게"], [1.15, "아주 크게"]];
    return {
      tab: "me",
      html: `
        <h1 class="page-title">개인</h1>
        <section class="profile-card">
          <div class="avatar" style="width:100px;height:100px"><img src="${M}" alt="" style="transform:none;object-fit:contain;padding:16px;background:${me.bg}" /></div>
          <div><h2 style="margin-bottom:12px">${me.name}</h2><p>${me.note}</p></div>
        </section>
        <a class="field" href="#/tokit">나의 기여도<span class="v">${I.chevR}</span></a>
        <a class="field" href="#/achieve">달성한 목표<span class="v"><span>${state.goals.filter((g) => g.done >= g.total).length}개</span>${I.chevR}</span></a>
        <a class="field" href="#/goal">목표 체중<span class="v"><span>${state.goalWeight}Kg</span>${I.chevR}</span></a>
        <a class="field" href="#/alerts">알림함<span class="v">${I.chevR}</span></a>
        <div class="slot-label" style="margin-top:30px">글자 크기</div>
        <div class="seg" style="grid-template-columns:repeat(3,1fr)" role="group" aria-label="글자 크기">
          ${scales.map(([v, l]) => `<button aria-pressed="${sc.textScale === v}" data-scale="${v}">${l}</button>`).join("")}
        </div>
        <div class="switch-row" style="margin:20px 16px 0">가족 알림 받기<button class="switch" role="switch" data-notify aria-checked="${sc.notify}" aria-label="가족 알림 받기"></button></div>
        <button class="switch-mode" data-mode style="margin-top:28px">다양한 기능, 적당한 화면</button>
        <button class="field" data-reset style="margin-top:30px;color:var(--ink-3);font-weight:600">처음 상태로 되돌리기</button>`,
      mount(root) {
        root.addEventListener("click", (e) => {
          const b = e.target.closest("[data-scale]");
          if (b) { sc.textScale = +b.dataset.scale; save(); rerender(); return; }
          if (e.target.closest("[data-notify]")) { sc.notify = !sc.notify; save(); rerender(); toast(sc.notify ? "알림을 켰어요" : "알림을 껐어요"); return; }
          if (e.target.closest("[data-mode]")) {
            askConfirm("기본 화면(작은 글씨)으로<br/>바꾸시겠습니까?").then((ok) => { if (ok) toast("기본 화면은 다음 버전에서 만나요"); });
            return;
          }
          if (e.target.closest("[data-reset]")) {
            askConfirm("기록을 모두 지우고<br/>처음 상태로 되돌릴까요?").then((ok) => {
              if (!ok) return;
              state = structuredClone(DEFAULT_STATE); state.seenAutoRoutine = true; save();
              toast("처음 상태로 되돌렸어요"); go("home");
            });
          }
        });
      },
    };
  };

  // 광고
  screens.ad = () => ({
    tab: null,
    html: `
      ${backbar("광고", "home")}
      <div class="meal-photo" style="height:300px"><img src="assets/img/omega.jpg" alt="오메가3 영양제" /></div>
      <div style="padding:0 20px">
        <span class="pill-ad" style="font-size:14px">광고</span>
        <h2 style="font-size:28px;margin:12px 0 10px">힘쑥쑥 영양제 오메가 3</h2>
        <p style="font-size:20px;line-height:1.6;color:var(--ink-2);margin:0 0 24px">피곤한 오늘! 오메가 3로 지치지 않는 힘을 채워 보세요. 하루 한 알, 아침 식사 후에 드세요.</p>
      </div>
      <div class="save-wrap"><button class="btn btn-primary" data-add-routine>복약 루틴에 추가하기</button></div>`,
    mount(root) {
      root.querySelector("[data-add-routine]").onclick = () => {
        if (!state.routine.some((r) => r.label === "오메가3 먹기")) {
          state.routine.push({ id: uid(), slot: "아침", label: "오메가3 먹기", done: false }); save();
        }
        state.viewing = "me"; save();
        toast("아침 루틴에 추가했어요"); go("home");
      };
    },
  });

  // 기록 그래프 (혈당 / 체중)
  function chartScreen({ title, list, unit, max, recordLabel, onRecord, extra = "" }) {
    const last = list[list.length - 1];
    const avg = Math.round((list.reduce((a, b) => a + b.v, 0) / list.length) * 10) / 10;
    return {
      tab: "report",
      html: `
        ${backbar(title, "report")}
        <section class="r-card" style="margin-bottom:16px">
          <div class="big-stats">
            <div><small>최근</small><b>${last.v}</b><small>${unit}</small></div>
            <div><small>평균</small><b>${avg}</b><small>${unit}</small></div>
          </div>
          <div class="bars labeled">${list.slice(-10).map((g) => `<div style="height:${Math.min(100, (g.v / max) * 100)}%"><span>${g.v}</span></div>`).join("")}</div>
          <div class="bar-dates">${list.slice(-10).map((g) => `<span>${g.d.split(".")[1]}</span>`).join("")}</div>
        </section>
        ${extra}
        <div class="save-wrap"><button class="btn btn-primary" data-record>${recordLabel}</button></div>
        <h3 class="slot-label">지난 기록</h3>
        ${[...list].reverse().map((g) => `<div class="field" style="font-weight:600">${g.d}<span class="v">${g.v} ${unit}</span></div>`).join("")}`,
      mount(root) { root.querySelector("[data-record]").onclick = onRecord; },
    };
  }
  const todayStr = () => "12.11"; // 앱 속 오늘 날짜(2025.12.11)
  screens.glucose = () => chartScreen({
    title: "혈당 기록", list: state.glucose, unit: "mg/dL", max: 200, recordLabel: "혈당 기록하기",
    extra: `<p class="hint">공복 혈당 정상 범위: 70 ~ 100 mg/dL</p>`,
    onRecord: () => askInput({ title: "혈당을 입력해주세요", type: "number", unit: "mg/dL" }).then((v) => {
      const n = parseFloat(v);
      if (!isNaN(n) && n > 20 && n < 600) { state.glucose.push({ d: todayStr(), v: n }); save(); rerender(); toast("혈당을 기록했어요"); }
    }),
  });
  function recordWeight() {
    askInput({ title: "오늘 체중을 입력해주세요", type: "number", unit: "Kg", value: state.weight }).then((v) => {
      const n = parseFloat(v);
      if (!isNaN(n) && n > 0 && n < 300) {
        state.weight = n; state.weights.push({ d: todayStr(), v: n }); save(); rerender(); toast("체중을 기록했어요");
      }
    });
  }
  screens.weight = () => chartScreen({
    title: "체중 기록", list: state.weights, unit: "Kg", max: 70, recordLabel: "체중 기록하기",
    extra: `<a class="field" href="#/goal">목표 체중<span class="v"><span>${state.goalWeight}Kg</span>${I.chevR}</span></a>`,
    onRecord: recordWeight,
  });

  // 목표 수정
  screens.goal = () => ({
    tab: "reward",
    html: `
      ${backbar("목표 수정", "tokit")}
      <button class="field" data-edit="weight">목표 체중<span class="v"><span>${state.goalWeight}Kg</span>${I.chevR}</span></button>
      ${state.goals.map((g) => `<button class="field" data-goal="${g.id}">${esc(g.label)}<span class="v"><span>${g.total}일</span>${I.chevR}</span></button>`).join("")}
      <div class="save-wrap" style="padding-top:20px"><button class="btn btn-light" data-new>+ 새 목표 추가하기</button></div>`,
    mount(root) {
      root.addEventListener("click", (e) => {
        if (e.target.closest('[data-edit="weight"]')) {
          askInput({ title: "목표 체중", type: "number", unit: "Kg", value: state.goalWeight }).then((v) => {
            const n = parseFloat(v);
            if (!isNaN(n) && n > 0 && n < 300) { state.goalWeight = n; save(); rerender(); toast("목표 체중을 바꿨어요"); }
          });
          return;
        }
        const gb = e.target.closest("[data-goal]");
        if (gb) {
          const g = state.goals.find((x) => x.id === gb.dataset.goal);
          askInput({ title: `${g.label} – 목표 일수`, type: "number", unit: "일", value: g.total }).then((v) => {
            const n = parseInt(v, 10);
            if (n > 0 && n < 400) { g.total = n; save(); rerender(); toast("목표를 바꿨어요"); }
          });
          return;
        }
        if (e.target.closest("[data-new]")) {
          askInput({ title: "새 목표 이름", placeholder: "예) 아침 산책하기" }).then((v) => {
            if (v) { state.goals.push({ id: uid(), label: v, done: 0, total: 30 }); save(); rerender(); toast("목표를 추가했어요"); }
          });
        }
      });
    },
  });

  // 달성 목표 확인
  screens.achieve = () => ({
    tab: "reward",
    html: `
      ${backbar("달성 목표 확인", "tokit")}
      ${state.goals.map((g) => {
        const pct = Math.min(100, Math.round((g.done / g.total) * 100));
        return `
        <div class="msg" style="min-height:96px">
          <span class="av"><img src="${M}" alt="" /><span class="badge">${pct >= 100 ? "🏆" : "🌱"}</span></span>
          <span class="body"><h3 style="font-size:24px">${esc(g.label)}</h3>
            <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div></span>
          <span class="pct" style="top:16px">${g.done}/${g.total}일</span>
        </div>`;
      }).join("")}
      <div class="save-wrap" style="padding-top:10px"><a class="btn btn-light" href="#/goal">목표 수정하기</a></div>`,
  });

  // 공지 상세
  screens["notice-view"] = (q) => {
    const n = state.notices.find((x) => x.id === q.get("id"));
    if (!n) return { tab: "reward", html: `${backbar("가족 공지", "notice")}<p class="empty">공지를 찾을 수 없어요.</p>` };
    return {
      tab: "reward",
      html: `
        ${backbar("가족 공지", "notice")}
        <article style="padding:4px 20px 20px">
          <h2 style="font-size:28px;margin:0 0 10px;line-height:1.35">${esc(n.title)}</h2>
          <div style="color:var(--ink-2);font-size:16px;margin-bottom:22px">${esc(n.by)} · ${n.date}</div>
          <p style="font-size:22px;line-height:1.6;margin:0;white-space:pre-wrap">${esc(n.body)}</p>
        </article>
        <div class="save-wrap two-btns" style="margin:0;padding:10px 16px">
          <button class="btn btn-primary" data-ok>확인했어요</button>
          ${n.by === "나" ? '<button class="btn btn-gray" data-del>삭제하기</button>' : '<a class="btn btn-light" href="#/notice">목록으로</a>'}
        </div>`,
      mount(root) {
        root.querySelector("[data-ok]").onclick = () => { toast("확인했다고 가족에게 알렸어요"); setTimeout(() => go("notice"), 500); };
        const d = root.querySelector("[data-del]");
        if (d) d.onclick = () => askConfirm("이 공지를<br/>삭제하시겠습니까?").then((ok) => {
          if (ok) { state.notices = state.notices.filter((x) => x.id !== n.id); save(); toast("삭제했어요"); go("notice"); }
        });
      },
    };
  };

  // 공지 쓰기
  screens["notice-new"] = () => ({
    tab: null,
    html: `
      <div class="formbar">
        <button class="back" data-back="notice" aria-label="뒤로">${I.chevL}</button>
        <h1>공지 쓰기</h1>
        <button class="done" data-save>등록</button>
      </div>
      <div class="task-input" style="padding-bottom:24px"><input id="nt-title" placeholder="제목을 입력해주세요." aria-label="공지 제목" /></div>
      <div class="memo-box"><textarea id="nt-body" placeholder="가족에게 알릴 내용을 입력해주세요." aria-label="공지 내용" style="min-height:220px"></textarea></div>
      <div class="save-wrap"><button class="btn btn-primary" data-save>공지 등록하기</button></div>`,
    mount(root) {
      root.addEventListener("click", (e) => {
        if (!e.target.closest("[data-save]")) return;
        const title = root.querySelector("#nt-title").value.trim();
        const body = root.querySelector("#nt-body").value.trim();
        if (!title) { toast("제목을 입력해주세요"); root.querySelector("#nt-title").focus(); return; }
        const d = new Date();
        state.notices.unshift({ id: uid(), title, body, by: "나", rel: 9, date: `${d.getFullYear()}. ${String(d.getMonth() + 1).padStart(2, "0")}. ${String(d.getDate()).padStart(2, "0")}` });
        save(); toast("공지를 등록했어요"); go("notice");
      });
    },
  });

  // ---------- router ----------
  function parse() {
    const h = location.hash.replace(/^#\/?/, "") || "home";
    const [name, qs] = h.split("?");
    return { name: screens[name] ? name : "home", q: new URLSearchParams(qs || "") };
  }
  let lastName = null;
  function rerender() { render(true); }
  function render(keepScroll) {
    const { name, q } = parse();
    const scroll = keepScroll && name === lastName ? appEl.scrollTop : 0;
    closeOverlay();
    const s = screens[name](q);
    const fresh = appEl.cloneNode(false); // 이전 화면의 이벤트 리스너 제거
    appEl.replaceWith(fresh);
    appEl = fresh;
    fresh.innerHTML = s.html;
    fresh.classList.toggle("with-tabs", !!s.tab);
    $device.classList.toggle("dark", !!s.dark);
    renderTabbar(s.tab);
    fresh.style.zoom = state.settings.textScale || 1;
    fresh.addEventListener("click", (e) => {
      const ln = e.target.closest('a[href^="#/"]');
      if (ln && ln.getAttribute("href") === location.hash) { e.preventDefault(); rerender(); return; }
      const b = e.target.closest("[data-back]");
      if (b) { e.preventDefault(); back(b.dataset.back); return; }
      if (e.target.closest('[data-act="menu"]')) { menuSheet(); return; }
      const mb = e.target.closest("[data-member]");
      if (mb) {
        if (mb.dataset.member === "ad") { go("ad"); return; }
        state.viewing = mb.dataset.member; save();
        if (name !== "home") go("home"); else rerender();
      }
    });
    if (s.mount) s.mount(fresh);
    fresh.scrollTop = scroll;
    lastName = name;
    document.title = `Pokit · ${pageTitle(name)}`;
  }
  const TITLES = { glucose: "혈당 기록", weight: "체중 기록", goal: "목표 수정", achieve: "달성 목표 확인", "notice-view": "공지", "notice-new": "공지 쓰기", ad: "광고", home: "일정", routine: "루틴 기록하기", report: "분석", meals: "식사 기록", camera: "촬영", "meal-new": "식사 기록", alerts: "알림", "alerts-sent": "보낸 알림", "alerts-received": "받은 알림", reward: "리워드", notice: "가족 공지", tokit: "토킷 키우기", challenge: "챌린지 현황", contrib: "챌린지 기여도", me: "개인" };
  const pageTitle = (n) => TITLES[n] || "";

  window.addEventListener("hashchange", () => render(false));
  render(false);
})();
