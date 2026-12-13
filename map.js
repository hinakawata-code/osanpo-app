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

const saveDialog = document.getElementById("save-dialog");
const titleInput = document.getElementById("title-input");
const dateInput = document.getElementById("date-input");

document.getElementById("done-button").addEventListener("click", () => {
  if (points.length < 2) {
    alert("2か所以上タップしてね");
    return;
  }

  titleInput.value = "";
  dateInput.value = new Date().toLocaleDateString("sv-SE"); // 今日の日付
  saveDialog.showModal(); // 入力欄を開く
});

document.getElementById("back-button").addEventListener("click", () => {
  saveDialog.close(); // 描く画面に戻る
});

document.getElementById("save-form").addEventListener("submit", (event) => {
  event.preventDefault(); // ページが再読み込みされないようにする
  const title = titleInput.value.trim() || "お散歩";
  const date = dateInput.value;
  saveDialog.close();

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
    const text = document.createElement("button"); // 押すと編集画面が開く
    text.type = "button";
    const name = document.createElement("strong");
    name.textContent = walk.title; // 文字としてそのまま表示
    const day = document.createElement("span");
    day.textContent = walk.date;
    text.append(name, day);
    text.addEventListener("click", () => openEdit(walk, saved));
    L.popup({ className: "walk-popup" }).setLatLng(event.latlng).setContent(text).openOn(map);
  });
}

// ===== 編集と削除 =====
const editDialog = document.getElementById("edit-dialog");
const editTitle = document.getElementById("edit-title");
const editDate = document.getElementById("edit-date");
let editing = null; // いま編集しているお散歩と、その線

function openEdit(walk, savedLine) {
  editing = { walk: walk, line: savedLine };
  editTitle.value = walk.title;
  editDate.value = walk.date;
  map.closePopup();
  editDialog.showModal();
}

// 保存データを作り直して書き込む。失敗したら false を返す
function updateWalks(change) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(change(loadWalks())));
    return true;
  } catch (error) {
    alert("保存できませんでした");
    return false;
  }
}

document.getElementById("edit-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const title = editTitle.value.trim() || "お散歩";
  const date = editDate.value;
  const ok = updateWalks((walks) =>
    walks.map((w) => (w.id === editing.walk.id ? { ...w, title: title, date: date } : w))
  );
  if (!ok) return;
  editing.walk.title = title;
  editing.walk.date = date;
  editDialog.close();
});

document.getElementById("delete-button").addEventListener("click", () => {
  if (!confirm("「" + editing.walk.title + "」を削除しますか？元に戻せません")) return;
  const ok = updateWalks((walks) => walks.filter((w) => w.id !== editing.walk.id));
  if (!ok) return;
  editing.line.remove();
  editDialog.close();
});

document.getElementById("edit-back").addEventListener("click", () => {
  editDialog.close();
});

// アプリを開いたときに、保存したルートを全部表示する
try {
  loadWalks().forEach(showWalk);
} catch (error) {
  alert("保存データを読み込めませんでした");
}
