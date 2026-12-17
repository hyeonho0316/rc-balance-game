const AXES = [
  { left: "E", right: "I", leftName: "외향 E", rightName: "내향 I" },
  { left: "M", right: "N", leftName: "아침형 M", rightName: "올빼미형 N" },
  { left: "T", right: "R", leftName: "정리파 T", rightName: "자유파 R" },
  { left: "D", right: "C", leftName: "배달파 D", rightName: "학식파 C" }
];

const QUESTIONS = [
  { axis: 0, text: "룸메이트가 친구들을 데려와 방에서 야식 파티를 하자고 한다.",
    a: { text: "좋지! 나도 같이 먹을래", letter: "E" },
    b: { text: "이어폰 끼고 내 할 일 할게", letter: "I" } },
  { axis: 1, text: "1교시 9시 수업이 있는 날, 나의 아침은?",
    a: { text: "7시에 일어나 여유롭게 아침 먹기", letter: "M" },
    b: { text: "8시 50분 기상, 강의실까지 전력 질주", letter: "N" } },
  { axis: 2, text: "지금 내 책상 위 상태는?",
    a: { text: "필기구까지 전부 제자리에 있다", letter: "T" },
    b: { text: "어디에 뭐가 있는지 나만 안다", letter: "R" } },
  { axis: 3, text: "저녁 시간, 배가 고프다.",
    a: { text: "배달 앱부터 연다", letter: "D" },
    b: { text: "오늘 학식 메뉴부터 확인한다", letter: "C" } },
  { axis: 0, text: "금요일 밤 RC 라운지에서 보드게임 모임이 열렸다.",
    a: { text: "바로 합류해서 분위기 메이커", letter: "E" },
    b: { text: "방에서 혼자 쉬는 게 최고의 금요일", letter: "I" } },
  { axis: 1, text: "과제가 가장 잘 되는 시간은?",
    a: { text: "햇살 들어오는 오전", letter: "M" },
    b: { text: "모두가 잠든 새벽 2시", letter: "N" } },
  { axis: 2, text: "빨래가 다 끝났다.",
    a: { text: "바로 개서 서랍에 넣는다", letter: "T" },
    b: { text: "건조대가 곧 옷장이다", letter: "R" } },
  { axis: 3, text: "기숙사 1층에 배달 음식이 잔뜩 쌓여 있는 걸 봤다.",
    a: { text: "나도 하나 시킬까...", letter: "D" },
    b: { text: "역시 가성비는 학식이지", letter: "C" } },
  { axis: 0, text: "엘리베이터에서 처음 보는 같은 층 학생을 만났다.",
    a: { text: "먼저 인사하고 말을 건다", letter: "E" },
    b: { text: "휴대폰을 보며 조용히 내린다", letter: "I" } },
  { axis: 1, text: "자정이 넘은 시간, 나는 지금?",
    a: { text: "이미 꿈나라", letter: "M" },
    b: { text: "이제부터가 진짜 하루", letter: "N" } },
  { axis: 2, text: "룸메이트 쪽 바닥에 물건이 굴러다닌다.",
    a: { text: "신경 쓰여서 한마디 한다", letter: "T" },
    b: { text: "내 자리만 괜찮으면 상관없다", letter: "R" } },
  { axis: 3, text: "시험 기간 밤샘 공부 중, 야식은?",
    a: { text: "치킨이나 마라탕 배달", letter: "D" },
    b: { text: "저녁 학식을 든든하게 먹어 두면 끝", letter: "C" } }
];

const TYPE_INFO = {
  EMTC: { name: "기숙사 반장", tagline: "아침부터 부지런하고 방도 깔끔한, 모두가 믿고 따르는 RC의 리더" },
  EMTD: { name: "아침형 파티 호스트", tagline: "정리된 방에서 친구들과 맛있는 걸 시켜 먹는 게 행복한 사람" },
  EMRC: { name: "햇살 자유인", tagline: "일찍 일어나 학식 먹고 여기저기 돌아다니는 에너지 부자" },
  EMRD: { name: "브런치 러버", tagline: "아침 일찍 친구들과 배달 브런치를 즐기는 느긋한 사교왕" },
  ENTC: { name: "새벽 모임 총무", tagline: "밤늦게까지 모임을 챙기지만 방 정리와 학식은 철저한 사람" },
  ENTD: { name: "야식 파티 플래너", tagline: "깔끔하게 치운 방에서 새벽 야식 파티를 여는 기획자" },
  ENRC: { name: "라운지 터줏대감", tagline: "밤마다 라운지에 가면 꼭 있는, 학식 정보통" },
  ENRD: { name: "배달의 왕", tagline: "새벽에도 친구들과 배달 음식을 나눠 먹는 RC의 분위기 메이커" },
  IMTC: { name: "새벽 도서관 지기", tagline: "조용히 일찍 일어나 정해진 루틴대로 하루를 보내는 모범생" },
  IMTD: { name: "조용한 계획러", tagline: "혼자만의 시간을 소중히 여기고, 정리된 방에서 배달 음식을 즐기는 사람" },
  IMRC: { name: "느긋한 아침 산책러", tagline: "아침 공기와 학식을 좋아하는, 편안함이 제일인 사람" },
  IMRD: { name: "아늑한 은둔자", tagline: "아침 햇살 아래 이불 속에서 배달 음식과 함께하는 휴식 장인" },
  INTC: { name: "새벽 연구원", tagline: "모두가 잠든 밤에 정돈된 책상에서 집중력이 폭발하는 사람" },
  INTD: { name: "새벽 전략가", tagline: "밤에 조용히 계획을 세우고 배달 야식으로 힘을 내는 사람" },
  INRC: { name: "달빛 방랑자", tagline: "밤에 조용히 활동하고, 꾸밈없이 편하게 사는 학식 애호가" },
  INRD: { name: "이불 속 장인", tagline: "새벽까지 이불 속에서 배달 음식과 함께하는 진정한 방순이 방돌이" }
};

const TRAITS = {
  E: "사람들과 함께 있을 때 에너지가 충전돼요. 라운지 모임이나 같이 밥 먹는 시간을 좋아해요.",
  I: "혼자만의 시간이 꼭 필요해요. 방은 나에게 조용히 쉬는 공간이에요.",
  M: "아침에 머리가 가장 잘 돌아가요. 일찍 자고 일찍 일어나는 편이에요.",
  N: "밤이 될수록 집중력이 올라가요. 소등 후에도 할 일이 많아요.",
  T: "물건이 제자리에 있어야 마음이 편해요. 공용 공간도 깔끔한 게 좋아요.",
  R: "조금 어질러져 있어도 괜찮아요. 편하게 지내는 게 우선이에요.",
  D: "배달 앱과 친해요. 먹고 싶은 메뉴를 바로 시켜 먹는 게 행복이에요.",
  C: "학식을 자주 이용해요. 가성비와 규칙적인 식사를 중요하게 생각해요."
};

let answers = [];
let currentIndex = 0;
let myCode = null;
let selectedFilters = [];

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(function (page) {
    page.classList.remove("active");
  });
  document.getElementById(pageId).classList.add("active");

  document.querySelectorAll(".nav-link").forEach(function (link) {
    link.classList.toggle("active", link.dataset.go === pageId);
  });

  if (pageId === "game" && answers.length === 0) {
    currentIndex = 0;
    renderQuestion();
  }
  if (pageId === "types") {
    renderTypes();
  }
  window.scrollTo(0, 0);
}

function startGame() {
  answers = [];
  showPage("game");
}

function renderQuestion() {
  const question = QUESTIONS[currentIndex];
  document.getElementById("q-number").textContent = currentIndex + 1;
  document.getElementById("progress-fill").style.width = (currentIndex / QUESTIONS.length) * 100 + "%";
  document.getElementById("question-text").textContent = question.text;
  document.getElementById("choice-a").textContent = question.a.text;
  document.getElementById("choice-b").textContent = question.b.text;
  document.getElementById("back-btn").style.visibility = currentIndex === 0 ? "hidden" : "visible";
}

function choose(option) {
  const question = QUESTIONS[currentIndex];
  answers[currentIndex] = question[option].letter;
  currentIndex = currentIndex + 1;

  if (currentIndex < QUESTIONS.length) {
    renderQuestion();
  } else {
    finishGame();
  }
}

function goBack() {
  if (currentIndex > 0) {
    currentIndex = currentIndex - 1;
    renderQuestion();
  }
}

function finishGame() {
  const leftCounts = [0, 0, 0, 0];
  const totals = [0, 0, 0, 0];

  for (let i = 0; i < QUESTIONS.length; i++) {
    const axisIndex = QUESTIONS[i].axis;
    totals[axisIndex] = totals[axisIndex] + 1;
    if (answers[i] === AXES[axisIndex].left) {
      leftCounts[axisIndex] = leftCounts[axisIndex] + 1;
    }
  }

  let code = "";
  for (let j = 0; j < AXES.length; j++) {
    if (leftCounts[j] > totals[j] / 2) {
      code = code + AXES[j].left;
    } else {
      code = code + AXES[j].right;
    }
  }

  const percents = [];
  for (let k = 0; k < AXES.length; k++) {
    percents.push(Math.round((leftCounts[k] / totals[k]) * 100));
  }

  try {
    localStorage.setItem("rcLastResult", code);
  } catch (error) {
  }

  answers = [];
  showResult(code, percents);
}

function flipLetter(code, axisIndex) {
  const axis = AXES[axisIndex];
  const letter = code[axisIndex] === axis.left ? axis.right : axis.left;
  return code.slice(0, axisIndex) + letter + code.slice(axisIndex + 1);
}

function showResult(code, percents) {
  myCode = code;
  const info = TYPE_INFO[code];

  document.getElementById("result-code").textContent = code;
  document.getElementById("result-name").textContent = info.name;
  document.getElementById("result-tagline").textContent = info.tagline;

  const bars = document.getElementById("result-bars");
  bars.innerHTML = "";
  if (percents) {
    for (let i = 0; i < AXES.length; i++) {
      bars.innerHTML +=
        '<div class="bar-row">' +
        "<span>" + AXES[i].leftName + " " + percents[i] + "%</span>" +
        '<div class="bar-track"><div class="bar-left" style="width:' + percents[i] + '%"></div></div>' +
        '<span class="right">' + (100 - percents[i]) + "% " + AXES[i].rightName + "</span>" +
        "</div>";
    }
  }

  const traitList = document.getElementById("result-traits");
  traitList.innerHTML = "";
  for (let i = 0; i < code.length; i++) {
    traitList.innerHTML += "<li><b>" + code[i] + "</b> " + TRAITS[code[i]] + "</li>";
  }

  const goodCode = flipLetter(code, 0);
  const badCode = flipLetter(flipLetter(code, 1), 2);
  document.getElementById("good-code").innerHTML = goodCode + '<span class="match-name">' + TYPE_INFO[goodCode].name + "</span>";
  document.getElementById("good-reason").textContent =
    "생활 시간과 정리 습관이 같아서 부딪힐 일이 적고, E와 I가 달라 서로의 부족한 부분을 채워 줘요.";
  document.getElementById("bad-code").innerHTML = badCode + '<span class="match-name">' + TYPE_INFO[badCode].name + "</span>";
  document.getElementById("bad-reason").textContent =
    "자는 시간과 정리 습관이 모두 달라요. 소등 시간과 청소 규칙을 처음에 같이 정해 두면 좋아요.";

  document.getElementById("copy-msg").textContent = "";
  showPage("result");
  history.replaceState(null, "", "#result=" + code);
}

function copyResultLink() {
  const link = location.origin + location.pathname + "#result=" + myCode;
  const message = document.getElementById("copy-msg");

  if (navigator.clipboard) {
    navigator.clipboard.writeText(link).then(function () {
      message.textContent = "링크를 복사했어요. 친구나 룸메이트에게 보내 보세요!";
    }).catch(function () {
      message.textContent = "복사가 안 되면 이 주소를 직접 복사해 주세요: " + link;
    });
  } else {
    message.textContent = "복사가 안 되면 이 주소를 직접 복사해 주세요: " + link;
  }
}

function renderFilters() {
  const row = document.getElementById("filter-row");
  row.innerHTML = "";
  for (let i = 0; i < AXES.length; i++) {
    const letters = [AXES[i].left, AXES[i].right];
    for (let j = 0; j < letters.length; j++) {
      const button = document.createElement("button");
      button.className = "filter-btn";
      button.textContent = letters[j];
      button.addEventListener("click", function () {
        toggleFilter(letters[j], i);
      });
      row.appendChild(button);
    }
  }
  const reset = document.createElement("button");
  reset.className = "btn";
  reset.textContent = "전체 보기";
  reset.addEventListener("click", function () {
    selectedFilters = [];
    renderTypes();
  });
  row.appendChild(reset);
}

function toggleFilter(letter, axisIndex) {
  const axis = AXES[axisIndex];
  const other = letter === axis.left ? axis.right : axis.left;

  if (selectedFilters.includes(letter)) {
    selectedFilters = selectedFilters.filter(function (item) {
      return item !== letter;
    });
  } else {
    selectedFilters = selectedFilters.filter(function (item) {
      return item !== other;
    });
    selectedFilters.push(letter);
  }
  renderTypes();
}

function renderTypes() {
  document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.classList.toggle("on", selectedFilters.includes(button.textContent));
  });

  const grid = document.getElementById("type-grid");
  grid.innerHTML = "";

  const codes = Object.keys(TYPE_INFO);
  let shown = 0;
  for (let i = 0; i < codes.length; i++) {
    const code = codes[i];
    let matches = true;
    for (let j = 0; j < selectedFilters.length; j++) {
      if (!code.includes(selectedFilters[j])) {
        matches = false;
      }
    }
    if (matches) {
      const mine = code === myCode ? " mine" : "";
      grid.innerHTML +=
        '<div class="type-card' + mine + '">' +
        '<div class="code">' + code + "</div>" +
        '<div class="name">' + TYPE_INFO[code].name + (mine ? " (나의 유형)" : "") + "</div>" +
        '<p class="tag">' + TYPE_INFO[code].tagline + "</p>" +
        "</div>";
      shown = shown + 1;
    }
  }
  if (shown === 0) {
    grid.innerHTML = '<p class="empty">조건에 맞는 유형이 없어요.</p>';
  }
}

function showLastResult() {
  let last = null;
  try {
    last = localStorage.getItem("rcLastResult");
  } catch (error) {
  }
  if (last && TYPE_INFO[last]) {
    myCode = last;
    document.getElementById("last-result").textContent =
      "지난번 결과: " + last + " · " + TYPE_INFO[last].name;
  }
}

function readSharedLink() {
  const hash = location.hash;
  if (hash.startsWith("#result=")) {
    const code = hash.replace("#result=", "").toUpperCase();
    if (TYPE_INFO[code]) {
      showResult(code, null);
    }
  }
}

document.querySelectorAll("[data-go]").forEach(function (element) {
  element.addEventListener("click", function () {
    showPage(element.dataset.go);
  });
});
document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("retry-btn").addEventListener("click", startGame);
document.getElementById("choice-a").addEventListener("click", function () {
  choose("a");
});
document.getElementById("choice-b").addEventListener("click", function () {
  choose("b");
});
document.getElementById("back-btn").addEventListener("click", goBack);
document.getElementById("copy-btn").addEventListener("click", copyResultLink);

renderFilters();
showLastResult();
readSharedLink();
