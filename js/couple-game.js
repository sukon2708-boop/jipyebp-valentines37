const questions = [
  {
    q: "เราเจอกันครั้งแรกที่ไหน",
    c: ["หน้ามหาลัยตาปี", "เขาปีบ", "หัวหิน"],
    correct: 0,
  },
  {
    q: "ของขวัญชิ้นแรกที่ซื้อให้",
    c: ["เข็มขัด", "น้ำหอม", "กระเป๋า"],
    correct: 1,
  },
  {
    q: "หนังเรื่องแรกที่ดูด้วยกัน",
    c: ["เสือ", "ธี่หยด 3", "ตำนานเครื่องจักรสังเวียนเลือด"],
    correct: 0,
  },
  {
    q: "เราเจอกันครั้งแรกวันที่เท่าไหร่",
    c: ["25 มิถุนายน 2568", "25 พฤษภาคม 2568", "25 กรกฎาคม 2568"],
    correct: 0,
  },
  {
    q: "อาหารที่เราชอบไปกินกัน",
    c: ["อาหารตามสั่ง", "อาหารทะเล", "ชาบูหมูกะทะ"],
    correct: 2,
  }
];


let index = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const choicesBox = document.getElementById("choices");
const answerHint = document.getElementById("answerHint");
const gameCard = document.getElementById("gameCard");

function renderQuestion() {
  const q = questions[index];
  questionText.textContent = `${index + 1}. ${q.q}`;
  answerHint.textContent = "";
  choicesBox.innerHTML = "";

  q.c.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = choice;
    btn.onclick = () => selectAnswer(i);
    choicesBox.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const q = questions[index];

  if (selected === q.correct) {
    score++;
    answerHint.textContent = " ตอบได้ตรงใจ";
  } else {
    answerHint.textContent = " ไม่เป็นไรนะ";
  }

  answerHint.textContent += " — " + q.explain;

  index++;

  setTimeout(() => {
    if (index < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

function showResult() {
  gameCard.innerHTML = `
    <h2>เล่นจบแล้ว </h2>
    <p class="subtle">คุณได้</p>
    <h6>${score} / ${questions.length} คะแนน</h6>
    <p class="subtle">${resultMessage()}</p>
  `;
}

function resultMessage() {
  if (score === 5) return "เข้ากันได้ดีมาก เหมือนเกิดมาเพื่อกันเลย ";
  if (score >= 3) return "หวานกำลังดี น่ารักมาก ";
  return "ความรักไม่ได้วัดที่คะแนน แต่หัวใจ ";
}

renderQuestion();
