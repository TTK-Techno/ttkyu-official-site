

const operationData = {
  line1: {
    name: "濃松新線",
    status: "平常運転",
    detail: "現在、遅延等はございません",
    reason: "現在、特記事項はありません",
    section: "全線",
    notice: "2027年度より東帝急濃松新線において愛環高谷線との相互直通運転を開始いたします。年末年始に終夜運転を行います。"
  },

  line2: {
    name: "まつもとエアポートライン",
    status: "平常運転",
    detail: "現在、遅延等はございません",
    reason: "現在、特記事項はございません",
    section: "全線",
    notice: "年末年始期間の為、休日ダイヤで運行しております"
  }
};

function updateOperation() {

  const lines = [
    { id: "line1", data: operationData.line1 },
    { id: "line2", data: operationData.line2 }
  ];

  lines.forEach(line => {

    const statusElement =
      document.getElementById(line.id + "-status");

    const detailElement =
      document.getElementById(line.id + "-detail");

    const cardElement =
      document.getElementById(line.id + "-card");

    if (!statusElement || !detailElement || !cardElement) {
      console.error("HTML要素が見つかりません:", line.id);
      return;
    }

    statusElement.textContent = line.data.status;
    detailElement.textContent = line.data.detail;

    document.getElementById(line.id + "-reason").textContent =
  "発生理由：" + line.data.reason;

document.getElementById(line.id + "-section").textContent =
  "対象区間：" + line.data.section;

document.getElementById(line.id + "-notice").textContent =
  "お知らせ：" + line.data.notice;

    statusElement.style.backgroundColor = "#168348";

    cardElement.classList.remove(
      "status-delay",
      "status-stop",
      "status-resume"
    );

    if (line.data.status === "一部遅延") {
      statusElement.style.backgroundColor = "#d58b00";
      cardElement.classList.add("status-delay");
    }

    if (
      line.data.status === "運転見合わせ" ||
      line.data.status === "運休"
    ) {
      statusElement.style.backgroundColor = "#c62828";
      cardElement.classList.add("status-stop");
    }

    if (line.data.status === "運転再開") {
      statusElement.style.backgroundColor = "#1769aa";
      cardElement.classList.add("status-resume");
    }

  });

  const now = new Date();

  document.getElementById("update-time").textContent =
    "情報更新時刻：" +
    now.getFullYear() + "/" +
    (now.getMonth() + 1) + "/" +
    now.getDate() + " " +
    String(now.getHours()).padStart(2, "0") + ":" +
    String(now.getMinutes()).padStart(2, "0");

}

updateOperation();
updateOverallOperation();

function toggleDetail(lineId) {
  const detail = document.getElementById(lineId + "-more");
  const button = detail.previousElementSibling;

  detail.classList.toggle("open");

  if (detail.classList.contains("open")) {
    button.textContent = "詳細を閉じる ▲";
  } else {
    button.textContent = "運行情報の詳細を見る ▼";
  }
}


function updateOverallOperation() {

  const statuses = [
    operationData.line1.status,
    operationData.line2.status
  ];

  const overall = document.querySelector(
    ".overall-operation"
  );

  const badge = document.getElementById(
    "overall-status"
  );

  const message = document.getElementById(
    "overall-message"
  );

  overall.classList.remove(
    "overall-delay",
    "overall-stop",
    "overall-resume"
  );

  if (statuses.includes("運転見合わせ") ||
      statuses.includes("運休")) {

    badge.textContent = "運転見合わせ・運休あり";
    badge.style.backgroundColor = "#c62828";
    message.textContent = "一部路線で運行に影響が出ています。";
    overall.classList.add("overall-stop");

  } else if (statuses.includes("一部遅延")) {

    badge.textContent = "遅延発生中";
    badge.style.backgroundColor = "#d58b00";
    message.textContent = "一部路線で遅れが発生しています。";
    overall.classList.add("overall-delay");

  } else if (statuses.includes("運転再開")) {

    badge.textContent = "運転再開";
    badge.style.backgroundColor = "#1769aa";
    message.textContent = "運転を再開しました。";
    overall.classList.add("overall-resume");

  } else {

    badge.textContent = "全線平常運転";
    badge.style.backgroundColor = "#168348";
    message.textContent = "現在、平常運転です。";

  }
}


function toggleNews(newsId) {
  const content = document.getElementById(newsId);
  const button = content.previousElementSibling;

  content.classList.toggle("open");

  if (content.classList.contains("open")) {
    button.textContent = "閉じる ▲";
  } else {
    button.textContent = "お知らせ全文を読む ▼";
  }
}


const railwayStations = [
  ["NS01", "岐阜", "ぎふ"],
  ["NS02", "新切通", "しんきりどおし"],
  ["NS03", "各務原中央", "かかみがはらちゅうおう"],
  ["NS04", "濃松鵜沼", "のうしょううぬま"],
  ["NS05", "新加茂", "しんかも"],
  ["NS06", "川辺かわまち", "かわべかわまち"],
  ["NS07", "美濃七宗", "みのひちそう"],
  ["NS09", "美濃白川", "みのしらかわ"],
  ["NS10", "美濃金山", "みのかなやま"],
  ["NS11", "飛騨金山", "ひだかなやま"],
  ["NS12", "美濃馬瀬", "みのまぜ"],
  ["NS13", "新下呂", "しんげろ"],
  ["NS14", "飛騨中原", "ひだなかはら"],
  ["NS15", "飛騨川上", "ひだかわかみ"],
  ["NS16", "新一之宮", "しんいちのみや"],
  ["NS17", "新高山", "しんたかやま"],
  ["NS18", "飛騨丹生川", "ひだにゅうかわ"],
  ["NS19", "濃松茶屋", "のうしょうちゃや"],
  ["NS20", "新飛騨大鍾乳洞", "しんひだだいしょうにゅうどう"],
  ["NS21", "飛騨本郷", "ひだほんごう"],
  ["NS22", "奥飛騨温泉口", "おくひだおんせんぐち"],
  ["NS23", "平湯温泉", "ひらゆおんせん"],
  ["NS25", "上高地口", "かみこうちぐち"],
  ["NS26", "安曇稲核", "あづみいねこき"],
  ["NS27", "奈川渡", "ながわど"],
  ["NS28", "信州安曇", "しんしゅうあづみ"],
  ["NS29 / MA01", "波田りんくう", "はたりんくう"],
  ["MA02", "信州まつもと空港", "しんしゅうまつもとくうこう"]
];


const stationDetails = {
  "NS01": { structure: "地上駅・島式ホーム", platforms: ["1番線", "2番線", "3番線", "4番線", "5番線", "6番線", "7番線(帝都急行線)", "8番線(帝都急行線)", "9番線(帝都急行線)","10番線(帝都急行線)", "11番線(帝都急行線)", "12番線(帝都急行線)"] }, // 岐阜
  "NS02": { structure: "地上駅・島式ホーム", platforms: ["1番線", "2番線"] }, // 新切通
  "NS03": { structure: "地上駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 各務原中央
  "NS04": { structure: "地上駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 濃松鵜沼
  "NS05": { structure: "地上駅・島式ホーム", platforms: ["1番線", "2番線"] }, // 新加茂
  "NS06": { structure: "地上駅・島式ホーム", platforms: ["1番線", "2番線"] }, // 川辺かわまち
  "NS07": { structure: "地上駅・島式ホーム", platforms: ["1番線", "2番線"] }, // 美濃七宗
  "NS09": { structure: "高架駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 美濃白川
  "NS10": { structure: "高架駅・島式ホーム", platforms: ["1番線", "2番線"] }, // 美濃金山
  "NS11": { structure: "高架駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 飛騨金山
  "NS12": { structure: "高架駅・島式ホーム", platforms: ["1番線", "2番線"] }, // 美濃馬瀬
  "NS13": { structure: "高架駅・島式ホーム", platforms: ["1番線", "2番線", "3番線", "4番線"] }, // 新下呂
  "NS14": { structure: "高架駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 飛騨中原
  "NS15": { structure: "高架駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 飛騨川上
  "NS16": { structure: "高架駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 新一之宮
  "NS17": { structure: "地上駅・島式ホーム", platforms: ["1番線", "2番線", "3番線", "4番線", "5番線"] }, // 新高山
  "NS18": { structure: "地上駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 飛騨丹生川
  "NS19": { structure: "地上駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 濃松茶屋
  "NS20": { structure: "高架駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 新飛騨大鍾乳洞
  "NS21": { structure: "高架駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 飛騨本郷
  "NS22": { structure: "地上駅・島式ホーム", platforms: ["1番線", "2番線", "3番線", "4番線"] }, // 奥飛騨温泉口
  "NS23": { structure: "地上駅・島式ホーム", platforms: ["1番線", "2番線"] }, // 平湯温泉
  "NS25": { structure: "高架駅・島式ホーム", platforms: ["1番線", "2番線"] }, // 上高地口
  "NS26": { structure: "高架駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 安曇稲核
  "NS27": { structure: "高架駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 奈川渡
  "NS28": { structure: "高架駅・相対式ホーム", platforms: ["1番線", "2番線"] }, // 信州安曇
  "NS29 / MA01": { structure: "高架駅・島式ホーム", platforms: ["1番線", "2番線"] }, // 波田りんくう
  "MA02": { structure: "高架駅・島式+相対式ホーム", platforms: ["1番線", "2番線", "3番線", "4番線", "5番線", "6番線"] } // 信州まつもと空港
};

function renderRailwayMap() {
  const list = document.getElementById("station-list");

  list.innerHTML = "";

  railwayStations.forEach((station, index) => {
    const button = document.createElement("button");

    button.className = "station-item";

    // 波田りんくう以降は青色
    if (index >= 26) {
      button.classList.add("ma-station");
    }

    button.innerHTML = `
      <span class="station-code">${station[0]}</span>
      <span class="station-name">${station[1]}</span>
      <span class="station-kana">${station[2]}</span>
    `;

    button.addEventListener("click", function() {
      showStationInfo(index, button);
    });

    list.appendChild(button);
  });
}


function showStationInfo(index, button) {
  const station = railwayStations[index];
  const info = document.getElementById("station-info");

  document.querySelectorAll(".station-item").forEach(item => {
    item.classList.remove("selected");
  });

  button.classList.add("selected");

  let lineName = "濃松新線";

  if (index === 26) {
    lineName = "濃松新線・まつもとエアポートライン";
  } else if (index === 27) {
    lineName = "まつもとエアポートライン";
  }

  const details = stationDetails[station[0]] || {
    structure: "未設定",
    platforms: []
  };

  const commonFacilities =
    "エレベーター、トイレ、待合室";

  const platformText = details.platforms.join("・");

  info.innerHTML = `
    <h3>${station[1]}</h3>
    <p>${station[2]}</p>

    <p><strong>駅番号：</strong>${station[0]}</p>
    <p><strong>路線：</strong>${lineName}</p>

    <hr>

    <p><strong>駅構造：</strong><br>
    ${details.structure}</p>

    <p><strong>駅設備：</strong><br>
    ${commonFacilities}</p>

    <p><strong>ホーム番線：</strong><br>
    ${platformText}</p>
  `;
}

renderRailwayMap();

function searchStations() {
  const input = document.getElementById(
    "station-search-input"
  );

  const keyword = input.value.trim().toLowerCase();

  const buttons = document.querySelectorAll(
    ".station-item"
  );

  let count = 0;

  buttons.forEach((button, index) => {
    const station = railwayStations[index];

    const searchText = [
      station[0],
      station[1],
      station[2]
    ].join(" ").toLowerCase();

    const matched = searchText.includes(keyword);

    button.style.display = matched ? "block" : "none";

    if (matched) {
      count++;
    }
  });

  document.getElementById(
    "search-result-count"
  ).textContent =
    keyword === ""
      ? "全28駅を表示しています。"
      : `${count}駅が見つかりました。`;
}

function clearStationSearch() {
  document.getElementById(
    "station-search-input"
  ).value = "";

  searchStations();
}


function toggleMenu() {
  document.getElementById("site-menu")
    .classList.toggle("active");
}
