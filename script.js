const members = [
  { name: "真弓孟之", group: "AmBitious" },
  { name: "永岡蓮王", group: "AmBitious" },
  { name: "岡佑吏", group: "AmBitious" },
  { name: "山中一輝", group: "AmBitious" },
  { name: "井上一太", group: "AmBitious" },
  { name: "浦陸斗", group: "AmBitious" },
  { name: "大内リオン", group: "AmBitious" },

  { name: "伊藤篤志", group: "Boys be" },
  { name: "池川侑希弥", group: "Boys be" },
  { name: "角紳太郎", group: "Boys be" },
  { name: "丸岡晃聖", group: "Boys be" },
  { name: "北村仁太郎", group: "Boys be" },
  { name: "中川惺太", group: "Boys be" },
  { name: "亀井海聖", group: "Boys be" },
  { name: "嵜本孝太朗", group: "Boys be" },
  { name: "岩倉司", group: "Boys be" },
  { name: "上垣廣祐", group: "Boys be" },
  { name: "千田藍生", group: "Boys be" },

  { name: "井上蒼生", group: "無所属" },
  { name: "渡邉大我", group: "無所属" },
  { name: "野田開仁", group: "無所属" },
  { name: "森ケイン", group: "無所属" },
  { name: "上田凱吏", group: "無所属" },
  { name: "岡野すこやか", group: "無所属" },
  { name: "谷口尊星", group: "無所属" },
  { name: "橋本誠吾", group: "無所属" },
  { name: "藤本有惺", group: "無所属" },
  { name: "元重瑛翔", group: "無所属" },
  { name: "廣末裕理", group: "無所属" },
  { name: "大田蒼空", group: "無所属" },
  { name: "岡田耕明", group: "無所属" },
  { name: "小尾颯", group: "無所属" },
  { name: "西野統真", group: "無所属" },
  { name: "濱出顕斗", group: "無所属" },
  { name: "伯井太陽", group: "無所属" },
  { name: "中崎結翔", group: "無所属" },
  { name: "三浦慎ノ亮", group: "無所属" },
  { name: "池田陸斗", group: "無所属"},
  { name: "今江翔", group: "無所属"},
  { name: "大西風雅", group: "無所属"},
  { name: "岡夢人", group: "無所属"},
  { name: "岡﨑彪太郎", group: "無所属"},
  { name: "亀井碧空", group: "無所属"},
  { name: "川上楓愛", group: "無所属"},
  { name: "川口拓馬", group: "無所属"},
  { name: "北野快浬", group: "無所属"},
  { name: "笹田陽之介", group: "無所属"},
  { name: "佐藤凛空", group: "無所属"},
  { name: "塩山直太朗", group: "無所属"},
  { name: "嶋﨑斗亜", group: "無所属"},
  { name: "瀬川嵐太", group: "無所属"},
  { name: "田﨑駿斗", group: "無所属"},
  { name: "デービスジョシュ", group: "無所属"},
  { name: "中川亜音", group: "無所属"},
  { name: "中須賀湊登", group: "無所属"},
  { name: "仲田慎平", group: "無所属"},
  { name: "中野英司", group: "無所属"},
  { name: "中本輝", group: "無所属"},
  { name: "西野湊人", group: "無所属"},
  { name: "野母一晟", group: "無所属"},
  { name: "藤田真暢", group: "無所属"},
  { name: "山上琉偉", group: "無所属"},
  { name: "山庄司蒼偉", group: "無所属"},
  { name: "山田輝虎", group: "無所属"}
];

let leftMember;
let rightMember;
let questionCount = 0;
let scores = {};

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-button");
const leftButton = document.getElementById("choice-left");
const rightButton = document.getElementById("choice-right");
const restartButton = document.getElementById("restart-button");
const xButton = document.getElementById("x-button");

const leftName = document.getElementById("name-left");
const rightName = document.getElementById("name-right");

const questionNumber = document.getElementById("question-number");
const ranking = document.getElementById("ranking");


/* =========================
   クイズ開始
========================= */

function startQuiz() {

  scores = {};

  members.forEach(function(member) {
    scores[member.name] = 0;
  });

  questionCount = 0;

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  showQuestion();
}


/* =========================
   ランダムに2人選ぶ
========================= */

function getRandomPair() {

  let leftIndex;
  let rightIndex;

  do {
    leftIndex =
      Math.floor(Math.random() * members.length);

    rightIndex =
      Math.floor(Math.random() * members.length);

  } while (leftIndex === rightIndex);

  return [
    members[leftIndex],
    members[rightIndex]
  ];
}


/* =========================
   問題表示
========================= */

function showQuestion() {

  if (questionCount >= 100) {
    showResult();
    return;
  }

  let pair;

  /* 最初の10問は完全ランダム */
  if (questionCount < 10) {

    pair = getRandomPair();

  } else {

    const sortedMembers =
      [...members].sort(function(a, b) {
        return scores[b.name] - scores[a.name];
      });

    const random = Math.random();

    /* 30%：上位5人 VS 下位10人 */
    if (random < 0.3) {

      const topPool =
        sortedMembers.slice(0, 5);

      const bottomPool =
        sortedMembers.slice(-10);

      const left =
        topPool[
          Math.floor(Math.random() * topPool.length)
        ];

      const right =
        bottomPool[
          Math.floor(Math.random() * bottomPool.length)
        ];

      pair = [left, right];

    /* 20%：上位5人 VS 中間 */
    } else if (random < 0.5) {

      const topPool =
        sortedMembers.slice(0, 5);

      const middlePool =
        sortedMembers.slice(5, 20);

      const left =
        topPool[
          Math.floor(Math.random() * topPool.length)
        ];

      const right =
        middlePool[
          Math.floor(Math.random() * middlePool.length)
        ];

      pair = [left, right];

    /* 50%：普通のランダム */
    } else {

      pair = getRandomPair();

    }
  }

  leftMember = pair[0];
  rightMember = pair[1];

  leftName.textContent = leftMember.name;
  rightName.textContent = rightMember.name;

  questionCount++;

  questionNumber.textContent =
    "Question " + questionCount + " / 100";
}


/* =========================
   選択
========================= */

function choose(member) {

  scores[member.name]++;

  showQuestion();
}


/* =========================
   結果表示
========================= */

function showResult() {

  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const sortedMembers =
    [...members].sort(function(a, b) {
      return scores[b.name] - scores[a.name];
    });

  const top9 =
    sortedMembers.slice(0, 9);

  ranking.innerHTML = "";

  top9.forEach(function(member, index) {

    const rank = index + 1;

    const item =
      document.createElement("div");

    item.className =
      "rank-item rank-" + rank;

    const rankDisplay =
      rank === 1 ? "👑" : rank;

    item.innerHTML =
      '<div class="rank-number">' +
      rankDisplay +
      '</div>' +

      '<div class="rank-name">' +
      member.name +
      '</div>';

    ranking.appendChild(item);
  });
}


/* =========================
   Xに投稿
========================= */

function postToX() {

  const sortedMembers =
    [...members].sort(function(a, b) {
      return scores[b.name] - scores[a.name];
    });

  const top9 =
    sortedMembers.slice(0, 9);

  const resultText =
    "💗 私の好き顔9選 💗\n\n" +
    "👑 " + top9[0].name + "\n" +
    "② " + top9[1].name + "\n" +
    "③ " + top9[2].name + "\n" +
    "④ " + top9[3].name + "\n" +
    "⑤ " + top9[4].name + "\n" +
    "⑥ " + top9[5].name + "\n" +
    "⑦ " + top9[6].name + "\n" +
    "⑧ " + top9[7].name + "\n" +
    "⑨ " + top9[8].name + "\n\n" +
    "#好き顔9選";

  const xUrl =
    "https://twitter.com/intent/tweet?text=" +
    encodeURIComponent(resultText);

  window.open(xUrl, "_blank");
}


/* =========================
   ボタン
========================= */

startButton.addEventListener("click", function() {
  startQuiz();
});


leftButton.addEventListener("click", function() {
  choose(leftMember);
});


rightButton.addEventListener("click", function() {
  choose(rightMember);
});


restartButton.addEventListener("click", function() {
  startQuiz();
});


xButton.addEventListener("click", function() {
  postToX();
});