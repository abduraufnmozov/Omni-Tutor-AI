"use strict";

const demoQuiz = {
  topic: "Fotosintez",
  questions: [
    {
      question: "O‘simliklar fotosintez jarayonida nimani hosil qiladi?",
      options: ["Kislorod va glyukoza", "Azot va suv", "Tuz va oqsil", "Faqat karbonat angidrid"],
      correctIndex: 0,
      explanation: "Fotosintezda o‘simliklar yorug‘lik yordamida suv va karbonat angidriddan glyukoza hosil qiladi, kislorod esa ajralib chiqadi."
    },
    {
      question: "Fotosintez asosan o‘simlik hujayrasining qaysi qismida sodir bo‘ladi?",
      options: ["Yadroda", "Xloroplastda", "Vakuolada", "Hujayra devorida"],
      correctIndex: 1,
      explanation: "Xloroplastlar tarkibidagi xlorofill yorug‘lik energiyasini tutadi va fotosintez shu yerda kechadi."
    },
    {
      question: "Fotosintez uchun zarur energiya manbai qaysi?",
      options: ["Shamol", "Tuproq", "Quyosh nuri", "O‘simlik ildizi"],
      correctIndex: 2,
      explanation: "Quyosh nuri fotosintez uchun energiya beradi. Ildiz esa asosan suv va mineral moddalarni shimadi."
    },
    {
      question: "O‘simlik fotosintezda karbonat angidridni qayerdan oladi?",
      options: ["Tuproqdan", "Havodan", "Ildizdan", "Gulidan"],
      correctIndex: 1,
      explanation: "Barglaridagi mayda teshikchalar orqali o‘simlik havodan karbonat angidridni qabul qiladi."
    },
    {
      question: "Fotosintez natijasida hosil bo‘lgan glyukoza o‘simlikka nima uchun kerak?",
      options: ["O‘sish va energiya olish uchun", "Faqat rangini o‘zgartirish uchun", "Suvni bug‘latish uchun", "Tuproq hosil qilish uchun"],
      correctIndex: 0,
      explanation: "Glyukoza o‘simlik uchun oziqa va energiya manbai bo‘lib, o‘sish va boshqa hayotiy jarayonlarda ishlatiladi."
    }
  ]
};

const $ = (selector) => document.querySelector(selector);
const STORE = "omnitutor.sessions";
let sessions = load();
let activeId = null;
let index = 0;
let controller = null;

const browserLocale = (navigator.languages?.[0] || navigator.language || "uz").toLowerCase();
const uiLocale = browserLocale.startsWith("ru") ? "ru" : browserLocale.startsWith("en") ? "en" : "uz";
document.documentElement.lang = uiLocale;

const uiText = {
  uz: {
    demo: "Demo ko‘rinish", sessions: "Sessiyalar", newTest: "Yangi test",
    heroTitle: "Mavzuni yozing, test tayyor", heroSubtitle: "Savollar, javob variantlari va izohlar bir joyda.",
    topic: "Mavzu", topicPlaceholder: "Masalan, fotosintez", level: "Daraja", easy: "Oson",
    medium: "O‘rtacha", hard: "Qiyin", grade: "Sinf", language: "Til",
    questionCount: "Savollar soni", other: "Boshqa", enterCount: "1–100 sonini kiriting",
    countPlaceholder: "Masalan, 25", createTest: "Testni yaratish", cancel: "Bekor qilish",
    aiNote: "AI xato qilishi mumkin. Muhim javoblarni tekshiring.",
    preparing: "Savollar tayyorlanmoqda…", writing: "AI yozmoqda", retry: "Qayta yechish",
    next: "Keyingi savol", result: "Natijani ko‘rish", correct: "To‘g‘ri.", wrong: "Noto‘g‘ri.",
    high: "Yuqori natija", mediumResult: "O‘rtacha natija", low: "Past natija, mavzuni takrorlang",
    question: "Savol", copy: "Nusxalash", copied: "Nusxalandi", copyFailed: "Nusxalab bo‘lmadi",
    cancelled: "Bekor qilindi.", connection: "Serverga ulanib bo‘lmadi. `python server.py` ishlayotganini tekshiring.",
    serverError: "Server xatosi", corrected: "Mavzu tuzatildi", maxCount: "100 tadan ko‘p bo‘lishi mumkin emas. 100 ta qilib o‘rnatildi.",
    minCount: "Kamida 3 ta savol tanlanishi kerak.",
  },
  en: {
    demo: "Demo", sessions: "Sessions", newTest: "New test",
    heroTitle: "Enter a topic, prepare a test", heroSubtitle: "Questions, answer options, and explanations in one place.",
    topic: "Topic", topicPlaceholder: "For example, photosynthesis", level: "Level", easy: "Easy",
    medium: "Medium", hard: "Hard", grade: "Grade", language: "Language",
    questionCount: "Number of questions", other: "Custom", enterCount: "Enter a number from 1 to 100",
    countPlaceholder: "For example, 25", createTest: "Create test", cancel: "Cancel",
    aiNote: "AI may make mistakes. Verify important answers.",
    preparing: "Preparing questions…", writing: "AI is writing", retry: "Try again",
    next: "Next question", result: "View results", correct: "Correct.", wrong: "Incorrect.",
    high: "Excellent result", mediumResult: "Average result", low: "Low result; review the topic",
    question: "Question", copy: "Copy", copied: "Copied", copyFailed: "Copy failed",
    cancelled: "Cancelled.", connection: "Cannot connect to the server. Make sure `python server.py` is running.",
    serverError: "Server error", corrected: "Topic corrected", maxCount: "More than 100 questions is not allowed. Set to 100.",
    minCount: "At least 3 questions are required.",
  },
  ru: {
    demo: "Демо", sessions: "Сессии", newTest: "Новый тест",
    heroTitle: "Введите тему — тест готов", heroSubtitle: "Вопросы, варианты ответов и пояснения в одном месте.",
    topic: "Тема", topicPlaceholder: "Например, фотосинтез", level: "Уровень", easy: "Легкий",
    medium: "Средний", hard: "Сложный", grade: "Класс", language: "Язык",
    questionCount: "Количество вопросов", other: "Другое", enterCount: "Введите число от 1 до 100",
    countPlaceholder: "Например, 25", createTest: "Создать тест", cancel: "Отмена",
    aiNote: "ИИ может ошибаться. Проверьте важные ответы.",
    preparing: "Вопросы готовятся…", writing: "ИИ пишет", retry: "Повторить",
    next: "Следующий вопрос", result: "Посмотреть результат", correct: "Правильно.", wrong: "Неправильно.",
    high: "Отличный результат", mediumResult: "Средний результат", low: "Низкий результат, повторите тему",
    question: "Вопрос", copy: "Копировать", copied: "Скопировано", copyFailed: "Не удалось скопировать",
    cancelled: "Отменено.", connection: "Не удалось подключиться к серверу. Проверьте, что `python server.py` запущен.",
    serverError: "Ошибка сервера", corrected: "Тема исправлена", maxCount: "Более 100 вопросов не допускается. Установлено 100.",
    minCount: "Необходимо минимум 3 вопроса.",
  },
};
const t = (key) => uiText[uiLocale][key] || uiText.en[key] || key;

function localizePage() {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
}

const languageCodes = [
  "aa","ab","ae","af","ak","am","an","ar","as","av","ay","az","ba","be","bg","bh","bi","bm","bn","bo","br","bs",
  "ca","ce","ch","co","cr","cs","cu","cv","cy","da","de","dv","dz","ee","el","en","eo","es","et","eu","fa","ff","fi",
  "fj","fo","fr","fy","ga","gd","gl","gn","gu","gv","ha","he","hi","ho","hr","ht","hu","hy","hz","ia","id","ie","ig",
  "ii","ik","io","is","it","iu","ja","jv","ka","kg","ki","kj","kk","kl","km","kn","ko","kr","ks","ku","kv","kw","ky",
  "la","lb","lg","li","ln","lo","lt","lu","lv","mg","mh","mi","mk","ml","mn","mr","ms","mt","my","na","nb","nd","ne",
  "ng","nl","nn","no","nr","nv","ny","oc","oj","om","or","os","pa","pi","pl","ps","pt","qu","rm","rn","ro","ru","rw",
  "sa","sc","sd","se","sg","si","sk","sl","sm","sn","so","sq","sr","ss","st","su","sv","sw","ta","te","tg","th","ti",
  "tk","tl","tn","to","tr","ts","tt","tw","ty","ug","uk","ur","uz","ve","vi","vo","wa","wo","xh","yi","yo","za","zh","zu"
];

function populateLanguages() {
  const select = $("#language-select");
  const names = new Intl.DisplayNames([uiLocale, "en"], { type: "language" });
  const preferred = uiLocale === "ru" ? "Русский" : uiLocale === "en" ? "English" : "O‘zbek";
  const options = languageCodes.map((code) => {
    let name;
    try { name = names.of(code) || code.toUpper(); } catch { name = code.toUpper(); }
    return { code, name };
  }).sort((a, b) => a.name.localeCompare(b.name, uiLocale));
  select.replaceChildren(...options.map(({ code, name }) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    option.selected = name === preferred;
    return option;
  }));
}

// Matn faqat textContent orqali qo'yiladi, shuning uchun HTML hech qachon bajarilmaydi.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(text, className, onClick) {
  const node = el("button", className, text);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}

// ```kod``` bloklari alohida, nusxalash tugmasi bilan chiqadi.
function rich(container, text) {
  text.split("```").forEach((part, i) => {
    if (i % 2 === 0) return container.append(el("span", "", part));
    const code = part.replace(/^[\w+#-]*\n/, "").trimEnd();
    const block = el("div", "code");
    const copy = button(t("copy"), "copy", async (event) => {
      event.stopPropagation();
      try {
        await navigator.clipboard.writeText(code);
        copy.textContent = t("copied");
      } catch {
        copy.textContent = t("copyFailed");
      }
    });
    block.append(copy, el("pre", "", code));
    container.append(block);
  });
  return container;
}

function isValid(s) {
  return s && typeof s.topic === "string" && Array.isArray(s.answers) && Array.isArray(s.questions)
    && s.questions.length > 0 && s.questions.every((q) => q && typeof q.question === "string"
      && typeof q.explanation === "string" && Array.isArray(q.options)
      && q.options.every((o) => typeof o === "string"));
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORE)).filter(isValid);
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify(sessions));
  } catch { /* xotira yopiq yoki to'lgan: sessiyalar shu oynada qoladi */ }
}

const current = () => sessions.find((s) => s.id === activeId);
const scoreOf = (s) => s.answers.filter((a, i) => a === s.questions[i]?.correctIndex).length;
const tone = (percent) => (percent >= 80 ? "good" : percent >= 50 ? "mid" : "bad");

function renderList() {
  $("#session-list").replaceChildren(...sessions.map((s) => {
    const done = s.answers.length === s.questions.length;
    const percent = Math.round((scoreOf(s) / s.questions.length) * 100);
    const row = el("li", s.id === activeId ? "active" : "");
    const open = button(s.topic, "open", () => show(s.id));
    const badge = el("span", `badge ${done ? tone(percent) : "mid"}`, done ? `${percent}%` : `${s.answers.length}/${s.questions.length}`);
    const remove = button("×", "remove", () => {
      if (!confirm(`“${s.topic}” sessiyasi o‘chirilsinmi?`)) return;
      sessions = sessions.filter((other) => other.id !== s.id);
      save();
      show(s.id === activeId ? null : activeId);
    });
    remove.setAttribute("aria-label", `${s.topic} sessiyasini o‘chirish`);
    row.append(open, badge, remove);
    return row;
  }));
}

function show(id) {
  activeId = id;
  const s = current();
  index = s ? Math.min(s.answers.length, s.questions.length) : 0;
  $("#quiz-view").hidden = !s;
  $("#sidebar").classList.remove("open");
  renderList();
  if (s) renderQuestion();
}

function renderQuestion() {
  const s = current();
  const view = $("#quiz-view");
  const total = s.questions.length;
  const progress = el("progress");
  progress.max = total;
  progress.value = s.answers.length;
  view.replaceChildren(el("h2", "", s.topic), progress);

  if (index >= total) {
    const percent = Math.round((scoreOf(s) / total) * 100);
    const words = { good: t("high"), mid: t("mediumResult"), bad: t("low") };
    view.append(
      el("p", `notice ${tone(percent)}`, `${words[tone(percent)]}: ${scoreOf(s)} / ${total} (${percent}%)`),
      button(t("retry"), "primary", () => {
        s.answers = [];
        save();
        show(s.id);
      }),
    );
    return;
  }

  const q = s.questions[index];
  const chosen = s.answers[index];
  view.append(el("p", "muted", `${t("question")} ${index + 1} / ${total}`), rich(el("div", "question"), q.question));
  q.options.forEach((option, i) => {
    const row = el("div", "option");
    const pick = button(String.fromCharCode(65 + i), "letter", () => {
      s.answers[index] = i;
      save();
      renderList();
      renderQuestion();
    });
    pick.disabled = chosen !== undefined;
    pick.setAttribute("aria-label", `Javob: ${option}`);
    row.addEventListener("click", () => pick.click());
    if (chosen !== undefined && i === q.correctIndex) row.classList.add("good");
    else if (chosen === i) row.classList.add("bad");
    row.append(pick, rich(el("div"), option));
    view.append(row);
  });
  if (chosen === undefined) return;
  const right = chosen === q.correctIndex;
  const note = el("div", `notice ${right ? "good" : "bad"}`);
  note.setAttribute("role", "status");
  note.append(el("strong", "", right ? t("correct") : t("wrong")), rich(el("span"), q.explanation));
  view.append(note, button(index === total - 1 ? t("result") : t("next"), "primary", () => {
    index += 1;
    renderQuestion();
  }));
}

function addSession(topic, questions) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  sessions = [{ id, topic, questions, answers: [] }, ...sessions].slice(0, 30);
  save();
  show(id);
}

async function readStream(response, onProgress) {
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) throw new Error("Aloqa uzildi. Qayta urinib ko‘ring.");
    buffer += value;
    const events = buffer.split("\n\n");
    buffer = events.pop();
    for (const block of events) {
      const [, name, data] = block.match(/^event: (\w+)\ndata: (.*)$/) || [];
      if (!name) continue;
      const payload = JSON.parse(data);
      if (name === "result") return payload;
      if (name === "error") throw new Error(payload.error);
      onProgress(payload.chars);
    }
  }
}

$("#quiz-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (controller) return;
  const form = new FormData(event.target);
  const topic = form.get("topic").trim();
  const status = $("#status");
  let count = Number(form.get("count"));
  if (!Number.isInteger(count) || count < 3) count = 3;
  if (count > 100) {
    count = 100;
    status.className = "notice mid";
    status.textContent = t("maxCount");
  }
  $("#count-select").value = String(count);
  controller = new AbortController();
  $("#start").disabled = true;
  $("#cancel").hidden = false;
  status.className = "notice mid loading";
  status.textContent = t("preparing");
  try {
    const response = await fetch("/api/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
      body: JSON.stringify({ topic, grade: form.get("grade"), language: form.get("language"), count }),
      signal: controller.signal,
    });
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error(body.error || `${t("serverError")} (${response.status}).`);
    }
    const quiz = await readStream(response, (chars) => {
      if (chars) status.textContent = `${t("writing")}: ${chars}`;
    });
    const correctedTopic = typeof quiz.correctedTopic === "string" ? quiz.correctedTopic.trim() : topic;
    if (correctedTopic && correctedTopic !== topic) {
      event.target.elements.topic.value = correctedTopic;
      status.className = "notice mid";
      status.textContent = `${t("corrected")}: ${topic} → ${correctedTopic}`;
      setTimeout(() => {
        status.textContent = "";
        status.className = "";
      }, 2500);
    } else {
      status.textContent = "";
      status.className = "";
    }
    addSession(correctedTopic || topic, quiz.questions);
  } catch (error) {
    status.className = "notice bad";
    status.textContent = error.name === "AbortError" ? t("cancelled")
      : error instanceof TypeError ? t("connection")
      : error.message;
  } finally {
    controller = null;
    $("#start").disabled = false;
    $("#cancel").hidden = true;
  }
});

$("#cancel").addEventListener("click", () => controller?.abort());
$("#demo").addEventListener("click", () => addSession(demoQuiz.topic, demoQuiz.questions));
$("#new").addEventListener("click", () => show(null));
$("#menu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

for (const button of document.querySelectorAll("#grade-control button")) {
  button.addEventListener("click", () => {
    document.querySelectorAll("#grade-control button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    $("#grade-select").value = button.dataset.grade;
  });
}

for (const button of document.querySelectorAll("#count-control button[data-count]")) {
  button.addEventListener("click", () => {
    document.querySelectorAll("#count-control button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    $("#count-select").value = button.dataset.count;
    $("#custom-count-wrap").hidden = true;
  });
}

$("#custom-count-button").addEventListener("click", () => {
  document.querySelectorAll("#count-control button").forEach((item) => item.classList.remove("active"));
  $("#custom-count-button").classList.add("active");
  $("#custom-count-wrap").hidden = false;
  $("#custom-count").value = $("#custom-count").value || "25";
  $("#custom-count").dispatchEvent(new Event("input"));
  $("#custom-count").focus();
});

$("#custom-count").addEventListener("input", () => {
  let value = Number($("#custom-count").value);
  if (!Number.isFinite(value)) return;
  value = Math.max(3, Math.min(100, Math.round(value)));
  $("#custom-count").value = String(value);
  let option = [...$("#count-select").options].find((item) => item.value === String(value));
  if (!option) {
    option = document.createElement("option");
    option.value = String(value);
    $("#count-select").append(option);
  }
  $("#count-select").value = String(value);
});

async function checkHealth() {
  const badge = $("#health");
  try {
    const { ollama } = await (await fetch("/health")).json();
    badge.className = `badge ${ollama ? "good" : "mid"}`;
    badge.textContent = ollama ? "AI tayyor" : "Ollama o‘chiq";
  } catch {
    badge.className = "badge bad";
    badge.textContent = "Server o‘chiq";
  }
}

localizePage();
populateLanguages();
checkHealth();
setInterval(checkHealth, 30000);
show(null);
