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
document.getElementById("add-button").addEventListener("click", () => {
  alert("ルートを描く機能は次のステップで作ります");
});
