// ===== おさんぽ相談（チャット画面） =====
// 質問の内容。文言を変えたいときはここを直します
const QUESTIONS = [
  { text: "どんなお散歩がしたい？", type: "grid", choices: [
      { label: "季節を感じる", art: `<svg width="64" height="60" viewBox="0 0 64 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M32 6c14 10 22 22 12 32-6 6-18 6-24 0C10 28 18 16 32 6z" fill="#FF3D8B"/><path d="M32 20v32"/></svg>` },
      { label: "水辺・自然", art: `<svg width="64" height="60" viewBox="0 0 64 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="44" cy="16" r="9" fill="#FFD400"/><path d="M6 36q9-9 18 0t18 0 18 0M6 48q9-9 18 0t18 0 18 0" stroke="#1E86B8" stroke-width="4"/></svg>` },
      { label: "歴史・文化", art: `<svg width="64" height="60" viewBox="0 0 64 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20q26-8 52 0M12 30h40M18 18v36M46 18v36" stroke="#D9361E" stroke-width="5"/></svg>` },
      { label: "下町・レトロ", art: `<svg width="64" height="60" viewBox="0 0 64 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 24h44v30H10z" fill="#fff"/><path d="M6 24l8-16h36l8 16z" fill="#FF8A1F"/><path d="M26 54V36h12v18"/></svg>` },
      { label: "カフェ・カルチャー", art: `<svg width="64" height="60" viewBox="0 0 64 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 26h30v14a15 15 0 01-30 0z" fill="#5FD4F4"/><path d="M44 30h4a7 7 0 010 14h-5M22 18q-4-5 0-10M34 18q-4-5 0-10"/></svg>` },
      { label: "都会・ショッピング", art: `<svg width="64" height="60" viewBox="0 0 64 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 22h36l4 34H10z" fill="#C9A7FF"/><path d="M22 28V16a10 10 0 0120 0v12"/></svg>` },
    ] },
  { text: "どのくらい歩きたい？", type: "list", choices: [
      { label: "30分未満", art: `<svg width="112" height="60" viewBox="0 0 112 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(56 0)"><circle cx="0" cy="14" r="11" fill="#FFD400"/><path d="M-5 11v1M5 11v1M-4 17q4 3 8 0"/><path d="M0 25v15M0 40l-10 14M0 40l11 13"/><path d="M-13 38L0 29l13 9"/></g></svg>` },
      { label: "1時間", art: `<svg width="112" height="60" viewBox="0 0 112 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(56 0)"><circle cx="0" cy="14" r="11" fill="#FFD400"/><path d="M-5 11v1M5 11v1M-5 17q5 5 10 0"/><path d="M0 25v15M0 40l-10 14M0 40l11 11"/><path d="M-13 38L0 29l13 9"/></g><path d="M20 9l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FF3D8B" stroke-width="1.5"/><path d="M92 11l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD400" stroke-width="1.5"/></svg>` },
      { label: "1時間半", art: `<svg width="112" height="60" viewBox="0 0 112 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(56 0)"><circle cx="0" cy="14" r="11" fill="#FFD400"/><path d="M-5 11v1M5 11v1M-6 17q6 7 12 0"/><path d="M0 25v15M0 40l-10 14M0 40l11 9"/><path d="M-15 22L0 30l15 -8"/></g><path d="M20 9l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FF3D8B" stroke-width="1.5"/><path d="M92 11l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD400" stroke-width="1.5"/><path d="M24 47V35l7 3"/><circle cx="21" cy="47" r="3" fill="#FF3D8B"/><path d="M94 37l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD400" stroke-width="1.5"/></svg>` },
      { label: "2時間", art: `<svg width="112" height="60" viewBox="0 0 112 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(56 0)"><circle cx="0" cy="14" r="11" fill="#FFD400"/><path d="M-5 11v1M5 11v1M-7 17q7 9 14 0"/><path d="M0 25v15M0 40l-10 14M0 40l11 7"/><path d="M-15 18L0 30l15 -12"/></g><path d="M20 9l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FF3D8B" stroke-width="1.5"/><path d="M92 11l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD400" stroke-width="1.5"/><path d="M24 47V35l7 3"/><circle cx="21" cy="47" r="3" fill="#FF3D8B"/><path d="M94 37l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD400" stroke-width="1.5"/><path d="M8 21l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FF3D8B" stroke-width="1.5"/><path d="M106 35V23l7 3"/><circle cx="103" cy="35" r="3" fill="#FF3D8B"/></svg>` },
      { label: "2時間以上", art: `<svg width="112" height="60" viewBox="0 0 112 60" aria-hidden="true" fill="none" stroke="#3D1E5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(56 0)"><circle cx="0" cy="14" r="11" fill="#FFD400"/><path d="M-5 11v1M5 11v1M-8 17q8 11 16 0"/><path d="M0 25v15M0 40l-10 14M0 40l11 5"/><path d="M-15 14L0 30l15 -16"/></g><path d="M20 9l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FF3D8B" stroke-width="1.5"/><path d="M92 11l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD400" stroke-width="1.5"/><path d="M24 47V35l7 3"/><circle cx="21" cy="47" r="3" fill="#FF3D8B"/><path d="M94 37l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD400" stroke-width="1.5"/><path d="M8 21l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FF3D8B" stroke-width="1.5"/><path d="M106 35V23l7 3"/><circle cx="103" cy="35" r="3" fill="#FF3D8B"/><path d="M36 -1l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FF3D8B" stroke-width="1.5"/><path d="M78 -1l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD400" stroke-width="1.5"/></svg>` },
    ] },
  { text: "どのエリアを歩きたい？", type: "map" },
];

// 質問3の地図
const AREA_MAP = `<svg class="map" viewBox="0 0 358 460" role="group" aria-label="東京23区の5つのエリア地図" fill="none" stroke="#3D1E5C" stroke-width="2" stroke-linejoin="round" style="background:#fff;border:3px solid #3D1E5C;border-radius:24px;box-sizing:border-box"><path d="M358 250C300 300 330 380 190 460H358z" fill="#BDE6F7" stroke="none"/><path class="area" data-area="北部・文教" role="button" tabindex="0" aria-label="北部・文教" aria-pressed="false" d="M40 38Q120 0 220 34Q238 90 208 134Q130 150 56 112Q22 70 40 38z" fill="#FFC2DD" stroke="#3D1E5C" stroke-width="3"/><path class="area" data-area="西部" role="button" tabindex="0" aria-label="西部" aria-pressed="false" d="M10 156Q70 116 136 150Q152 230 130 320Q80 362 18 320Q0 230 10 156z" fill="#FFD27A" stroke="#3D1E5C" stroke-width="3"/><path class="area" data-area="都心" role="button" tabindex="0" aria-label="都心" aria-pressed="false" d="M146 164Q196 136 258 176Q270 230 304 266Q240 304 160 282Q136 220 146 164z" fill="#B6EDA8" stroke="#3D1E5C" stroke-width="3"/><path class="area" data-area="南部・湾岸" role="button" tabindex="0" aria-label="南部・湾岸" aria-pressed="false" d="M110 328Q190 288 304 286Q326 340 268 396Q190 456 86 420Q68 362 110 328z" fill="#D8C2FF" stroke="#3D1E5C" stroke-width="3"/><path class="area" data-area="東部" role="button" tabindex="0" aria-label="東部" aria-pressed="false" d="M242 20Q312 0 342 50Q354 150 332 226Q290 248 258 160Q224 130 232 76z" fill="#B5E4FF" stroke="#3D1E5C" stroke-width="3"/><path d="M296 82l8-52 8 52M299 64h10M304 30V20"/><path d="M276 196h44l-6-12h-32zM282 196v22M314 196v22" fill="#FF8A1F"/><path d="M60 58h34V36l-9-12-9 12v10H60z" fill="#fff"/><circle cx="76" cy="42" r="4"/><path d="M190 48v10"/><circle cx="190" cy="43" r="8" fill="#4CAF7A"/><path d="M36 292v10"/><circle cx="36" cy="287" r="8" fill="#4CAF7A"/><path d="M56 298v10"/><circle cx="56" cy="293" r="8" fill="#4CAF7A"/><path d="M78 298h34M78 290h34M82 298v10M108 298v10"/><path d="M166 272v-26h14v26M184 272v-36h16v36" fill="#fff"/><path d="M226 272l12-48 12 48M232 254h12" stroke="#E5391E" stroke-width="3"/><path d="M196 410h84M214 414v-42M258 414v-42M196 410q18-36 18-36q22 40 44 0q0 0 22 36"/><path d="M112 392v10"/><circle cx="112" cy="387" r="8" fill="#4CAF7A"/><g stroke="none" text-anchor="middle"><rect x="78" y="64" width="108" height="23" rx="11.5" fill="#fff"/><text x="132" y="80" font-size="14" fill="#3D1E5C" data-label="北部・文教">北部・文教</text><text x="132" y="101" font-size="11" fill="#3D1E5C">文京・豊島・北など</text></g><g stroke="none" text-anchor="middle"><rect x="18" y="196" width="108" height="23" rx="11.5" fill="#fff"/><text x="72" y="212" font-size="14" fill="#3D1E5C" data-label="西部">西部</text><text x="72" y="233" font-size="11" fill="#3D1E5C">中野・杉並・世田谷</text></g><g stroke="none" text-anchor="middle"><rect x="150" y="182" width="108" height="23" rx="11.5" fill="#fff"/><text x="204" y="198" font-size="14" fill="#3D1E5C" data-label="都心">都心</text><text x="204" y="219" font-size="11" fill="#3D1E5C">千代田・中央・港</text></g><g stroke="none" text-anchor="middle"><rect x="126" y="328" width="108" height="23" rx="11.5" fill="#fff"/><text x="180" y="344" font-size="14" fill="#3D1E5C" data-label="南部・湾岸">南部・湾岸</text><text x="180" y="365" font-size="11" fill="#3D1E5C">品川・大田・江東</text></g><g stroke="none" text-anchor="middle"><rect x="236" y="96" width="108" height="23" rx="11.5" fill="#fff"/><text x="290" y="112" font-size="14" fill="#3D1E5C" data-label="東部">東部</text><text x="290" y="133" font-size="11" fill="#3D1E5C">台東・墨田・足立</text></g></svg>`;

const chatScreen = document.getElementById("chat-screen");
const chatStep = document.getElementById("chat-step");
const chatQuestion = document.getElementById("chat-question");
const chatHint = document.getElementById("chat-hint");
const chatBody = document.getElementById("chat-body");
const chatSkip = document.getElementById("chat-skip");
const chatNext = document.getElementById("chat-next");

let step = 0;     // いま何問目か（0から数える）
let answers = []; // 質問ごとの答え

// 選ぶ・選び直す
function toggle(name, element) {
  const selected = answers[step];
  if (selected.has(name)) selected.delete(name);
  else selected.add(name);
  element.setAttribute("aria-pressed", selected.has(name));
  const label = chatBody.querySelector(`[data-label="${name}"]`);
  if (label) label.textContent = (selected.has(name) ? "✓ " : "") + name;
}

function showQuestion() {
  const question = QUESTIONS[step];
  chatStep.textContent = step + 1 + " / " + QUESTIONS.length;
  chatQuestion.textContent = question.text;
  chatHint.hidden = false;
  chatSkip.hidden = false;
  chatNext.textContent = step === QUESTIONS.length - 1 ? "結果を見る" : "次へ";
  chatBody.className = "choices " + question.type;
  chatBody.innerHTML = ""; // 前の質問を消す
  chatScreen.scrollTop = 0;

  if (question.type === "map") {
    chatBody.innerHTML = AREA_MAP;
    chatBody.querySelectorAll(".area").forEach((area) => {
      const name = area.dataset.area;
      area.addEventListener("click", () => toggle(name, area));
      area.addEventListener("keydown", (event) => {
        if (event.key === "Enter") toggle(name, area);
      });
      // 「もどる」で来たときは、選んでいた状態を復元
      if (answers[step].has(name)) {
        area.setAttribute("aria-pressed", "true");
        chatBody.querySelector(`[data-label="${name}"]`).textContent = "✓ " + name;
      }
    });
    return;
  }

  question.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.innerHTML = choice.art + "<span>" + choice.label + "</span>"; // 自分で書いた固定の内容だけ
    button.setAttribute("aria-pressed", answers[step].has(choice.label));
    button.addEventListener("click", () => toggle(choice.label, button));
    chatBody.append(button);
  });
}

// ===== コースの提案 =====
const PIN = `<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" stroke="#3d1e5c" stroke-width="2"><path d="M18 33S7 22 7 14a11 11 0 0122 0c0 8-11 19-11 19z" fill="#5fd4f4"/><circle cx="18" cy="14" r="4" fill="#fff"/></svg>`;

// 1つのコースに点数を付ける
function judge(course) {
  const [scenes, times, areas] = answers.map((set) => [...set]);
  const order = QUESTIONS[1].choices.map((c) => c.label);
  const missed = []; // 合わなかった条件
  let score = 0;
  let hits = 0;

  scenes.forEach((s) => {
    if (course.scenes.includes(s)) { score += 3; hits += 1; }
    else missed.push(s);
  });
  if (times.length) {
    if (times.includes(course.time)) { score += 3; hits += 1; }
    else {
      const near = times.some((t) => Math.abs(order.indexOf(t) - order.indexOf(course.time)) === 1);
      if (near) score += 1;
      missed.push(...times);
    }
  }
  if (areas.length) {
    if (areas.some((a) => course.areas.includes(a))) { score += 3; hits += 1; }
    else missed.push(...areas);
  }

  let note = "条件にぴったり！";
  if (missed.length) {
    note = hits ? "「" + missed.join("」「") + "」以外はぴったり" : "条件に近いコースだよ";
  }
  if (!scenes.length && !times.length && !areas.length) note = "おまかせで選んだよ";
  return { course: course, score: score, note: note, random: Math.random() };
}

// 文字を入れた部品を作る
function make(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text) element.textContent = text;
  return element;
}

function makeTag(label, art) {
  const selected = answers.some((set) => set.has(label));
  const item = make("div", "tag" + (selected ? " hit" : ""));
  const icon = make("span", "tag-icon");
  icon.innerHTML = art; // このファイルに書いたイラストだけ
  item.append(icon, make("span", "", label));
  return item;
}

let details = {}; // くわしい情報（details.json）
let backTo = null; // 「もどる」で戻る先

// 候補の一覧（いちばん上は大きく表示）
function drawResult(list, mainIndex) {
  backTo = null;
  chatBody.className = "result";
  chatBody.innerHTML = "";
  const { course, note } = list[mainIndex];
  const main = make("button", "course main");
  main.append(make("h3", "", course.name));
  main.append(make("div", "", course.time + "・" + course.areas.join("、")));
  main.append(make("div", "note", note));
  main.append(make("div", "more", "くわしく見る ›"));
  main.addEventListener("click", () => showDetail(list, mainIndex));
  chatBody.append(main, make("div", "", "ほかの候補（押すと切り替え）"));

  list.forEach((item, i) => {
    if (i === mainIndex) return;
    const button = make("button", "course");
    button.append(
      make("div", "", item.course.name),
      make("div", "", item.course.time + "・" + item.course.areas.join("、")),
      make("div", "note", item.note)
    );
    button.addEventListener("click", () => drawResult(list, i));
    chatBody.append(button);
  });

  const art = (q, label) => QUESTIONS[q].choices.find((c) => c.label === label).art;
  const tags = make("div", "tags");
  course.scenes.forEach((s) => tags.append(makeTag(s, art(0, s))));
  tags.append(makeTag(course.time, art(1, course.time)));
  course.areas.forEach((a) => tags.append(makeTag(a, PIN)));
  chatBody.append(tags);
}

// 1つのコースのくわしい画面（キャッチ → わくわくポイント → ルート → 見どころ）
// ルートをGoogleマップの経路で開く（APIキー不要）。経由地は3つまで（スマホのブラウザの上限）
function mapsUrl(route) {
  const names = route.map(([name]) => name);
  const enc = (s) => encodeURIComponent(s);
  const origin = names[0];
  const destination = names[names.length - 1];
  const waypoints = names.slice(1, -1).slice(0, 3);
  let url = "https://www.google.com/maps/dir/?api=1&origin=" + enc(origin) + "&destination=" + enc(destination) + "&travelmode=walking";
  if (waypoints.length) url += "&waypoints=" + waypoints.map(enc).join("%7C");
  return url;
}

function makeMapsButton(route) {
  const wrap = make("div", "maps-wrap");
  const link = make("a", "maps-btn", "Googleマップで道を見る");
  link.href = mapsUrl(route);
  link.target = "_blank";
  link.rel = "noopener";
  wrap.append(link, make("div", "maps-note", "Googleマップが開きます"));
  return wrap;
}

function showDetail(list, index) {
  const course = list[index].course;
  const info = details[course.name];
  chatStep.textContent = "";
  chatBody.className = "detail";
  chatBody.innerHTML = "";

  const head = make("div", "card main");
  head.append(make("div", "small", course.name));
  if (info) head.append(make("div", "catch", info.catch));
  chatBody.append(head);

  if (!info) {
    chatBody.append(make("div", "card text", "くわしい情報は準備中です"));
  } else {
    const points = make("div", "card");
    points.append(make("div", "section-title", "わくわくポイント"));
    const pills = make("div", "pills");
    info.points.forEach((p) => pills.append(make("div", "pill", p)));
    points.append(pills);

    const route = make("div", "card");
    route.append(make("div", "section-title big", "ルート"));
    info.route.forEach(([name, walk], i) => {
      const stop = make("div", "stop");
      stop.append(make("span", "num", String(i + 1)), make("span", "", name));
      route.append(stop);
      if (walk) route.append(make("div", "walk", "徒歩" + walk + "分"));
    });

    const text = make("div", "card text");
    text.append(make("div", "section-title", "見どころ"), info.text);
    const people = make("div", "card people-card");
    people.append(make("div", "section-title", "こんな人におすすめ"));
    const chips = make("div", "people");
    info.people.forEach((p) => chips.append(make("span", "chip", p)));
    people.append(chips);
    const mapBtn = makeMapsButton(info.route);
    chatBody.append(points, route, mapBtn, text, people);
  }
  backTo = () => {
    chatStep.textContent = "完了";
    drawResult(list, index);
  };
}

async function showResult() {
  chatStep.textContent = "完了";
  chatQuestion.textContent = "こんなお散歩はどう？";
  chatHint.hidden = true;
  chatSkip.hidden = true;
  chatNext.textContent = "地図にもどる";
  chatBody.className = "result";
  chatBody.textContent = "さがしているよ…";
  try {
    const response = await fetch("courses.json");
    const courses = await response.json();
    details = await fetch("details.json").then((r) => r.json()).catch(() => ({}));
    // 点数の高い順に3件（同じ点ならランダム）
    const best = courses.map(judge)
      .sort((a, b) => b.score - a.score || a.random - b.random)
      .slice(0, 3);
    if (step >= QUESTIONS.length) drawResult(best, 0);
  } catch (error) {
    chatBody.textContent = "コースを読み込めませんでした";
  }
}

function goNext() {
  step += 1;
  if (step < QUESTIONS.length) showQuestion();
  else showResult();
}

document.getElementById("chat-button").addEventListener("click", () => {
  step = 0;
  answers = QUESTIONS.map(() => new Set());
  chatScreen.hidden = false;
  showQuestion();
});

document.getElementById("chat-back").addEventListener("click", () => {
  if (backTo) { const back = backTo; backTo = null; back(); return; }
  if (step === 0) {
    chatScreen.hidden = true;
    return;
  }
  step -= 1;
  showQuestion();
});

chatSkip.addEventListener("click", () => {
  answers[step].clear();
  goNext();
});

chatNext.addEventListener("click", () => {
  if (step >= QUESTIONS.length) chatScreen.hidden = true;
  else goNext();
});
