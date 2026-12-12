// 地図を作る（中心は東京駅、数字が大きいほど拡大）
const map = L.map("map", {
  zoomControl: false,
  attributionControl: false,
}).setView([35.681236, 139.767125], 15);

// 国土地理院の淡色地図を読み込む
L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution:
    '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">地理院タイル</a>',
}).addTo(map);

// 出典は「＋」ボタンと重ならないように左下に表示
L.control.attribution({ position: "bottomleft" }).addTo(map);

// ボタンの動きは次のステップ以降で作ります
document.getElementById("menu-button").addEventListener("click", () => {
  alert("お散歩一覧は準備中です");
});
// ===== ルートを描く =====
const addButton = document.getElementById("add-button");
const drawBar = document.getElementById("draw-bar");

let isDrawing = false; // 描いている最中かどうか
let points = [];       // タップした場所の一覧
let line = null;       // いま描いている線
let dots = L.layerGroup().addTo(map); // タップした点

// points の内容に合わせて、線と点を描き直す
function redraw() {
  line.setLatLngs(points);
  dots.clearLayers();
  points.forEach((point) => {
    L.circleMarker(point, {
      radius: 6,
      color: "#3d1e5c",
      fillColor: "#ffd400",
      fillOpacity: 1,
    }).addTo(dots);
  });
}

// 描くモードを終わる
function stopDrawing() {
  isDrawing = false;
  dots.clearLayers();
  drawBar.hidden = true;
  addButton.hidden = false;
  map.doubleClickZoom.enable();
}

addButton.addEventListener("click", () => {
  isDrawing = true;
  points = [];
  line = L.polyline([], { color: "#ff3d8b", weight: 8, dashArray: "2 14" }).addTo(map);
  drawBar.hidden = false;
  addButton.hidden = true;
  map.doubleClickZoom.disable(); // 連続タップで拡大しないようにする
});

map.on("click", (event) => {
  if (!isDrawing) return;
  points.push(event.latlng);
  redraw();
});

document.getElementById("undo-button").addEventListener("click", () => {
  points.pop();
  redraw();
});

document.getElementById("cancel-button").addEventListener("click", () => {
  line.remove();
  stopDrawing();
});

document.getElementById("done-button").addEventListener("click", () => {
  if (points.length < 2) {
    alert("2か所以上タップしてね");
    return;
  }

  const title = prompt("お散歩のタイトルは？", "お散歩");
  if (title === null) return; // キャンセルしたら描く画面に戻る
  const today = new Date().toLocaleDateString("sv-SE"); // 例: 2026-12-12
  const date = prompt("日付は？", today);
  if (date === null) return;

  const walk = { id: Date.now(), title: title, date: date, points: points };
  try {
    const walks = loadWalks();
    walks.push(walk);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(walks));
  } catch (error) {
    alert("保存できませんでした");
    return;
  }
  line.remove();
  showWalk(walk); // 保存した線として描き直す
  stopDrawing();
});

// ===== 保存と読み込み =====
const STORAGE_KEY = "osanpo-walks"; // ブラウザに保存するときの名前

function loadWalks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

// 保存したお散歩を線で表示する。タップするとタイトルと日付が出る
function showWalk(walk) {
  const saved = L.polyline(walk.points, { color: "#ff3d8b", weight: 8 }).addTo(map);
  saved.on("click", (event) => {
    if (isDrawing) return;
    const text = document.createElement("div");
    text.textContent = walk.title + "（" + walk.date + "）"; // 文字としてそのまま表示
    L.popup().setLatLng(event.latlng).setContent(text).openOn(map);
  });
}

// アプリを開いたときに、保存したルートを全部表示する
try {
  loadWalks().forEach(showWalk);
} catch (error) {
  alert("保存データを読み込めませんでした");
}
