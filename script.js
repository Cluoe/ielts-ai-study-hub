const STORAGE_KEYS = {
  mistakes: "ielts-ai-study-hub-mistakes",
  tasks: "ielts-ai-study-hub-tasks",
  essayDraft: "ielts-ai-study-hub-essay-draft"
};

const todayTasks = [
  {
    id: "listen",
    title: "听力精听",
    detail: "完成 4 道 Section 1 填空题并复盘原文词汇"
  },
  {
    id: "read",
    title: "阅读定位",
    detail: "完成一组判断题，记录同义替换"
  },
  {
    id: "write",
    title: "写作输出",
    detail: "Task 1 或 Task 2 限时写一篇"
  },
  {
    id: "speak",
    title: "口语扩展",
    detail: "随机抽 2 题，练观点、原因、例子"
  },
  {
    id: "review",
    title: "错题复盘",
    detail: "查看本地错题本，写出下一次避错策略"
  }
];

const listeningPractice = {
  context: "场景：学生致电 Riverside College 咨询周末雅思备考课程。请根据音频内容完成信息填空。",
  transcript:
    "Good morning. I'm calling about the weekend IELTS preparation course at Riverside College. The course is an intensive two-day programme for students who need to identify common mistakes before their next test. Registration opens at eight forty-five on Saturday, and the first practice test begins at nine thirty. The full weekend fee is eighty-five pounds, which includes printed materials and individual feedback from a tutor. Please bring a photo ID to the reception desk. Students who complete both days will receive a certificate of attendance.",
  duration: 72,
  questions: [
    {
      id: "l1",
      text: "The IELTS preparation course is held at __________.",
      answer: ["riverside college"],
      type: "Listening - 信息填空",
      advice: "注意地点名通常会在开头直接给出，大小写不影响答案。"
    },
    {
      id: "l2",
      text: "Registration opens at __________ on Saturday.",
      answer: ["8:45", "eight forty-five", "eight forty five"],
      type: "Listening - 时间识别",
      advice: "听到时间后要立刻判断题目问的是 registration 还是 practice test。"
    },
    {
      id: "l3",
      text: "The full weekend fee is __________ pounds.",
      answer: ["85", "eighty-five", "eighty five"],
      type: "Listening - 数字信息",
      advice: "金额题容易受材料费、押金等干扰，要确认题干里的 full weekend fee。"
    },
    {
      id: "l4",
      text: "Students need to bring a __________ to reception.",
      answer: ["photo id", "photo identification", "photo i.d."],
      type: "Listening - 物品信息",
      advice: "bring 后面的名词是关键，注意 photo ID 这种常见证件表达。"
    }
  ],
  vocabulary: {
    intensive: {
      cn: "密集的，高强度的",
      pronunciation: "in-TEN-siv，重音在第二音节",
      exam: "常用于课程、训练、复习安排；听力中可能替换为 concentrated 或 full-time。"
    },
    identify: {
      cn: "识别，确认",
      pronunciation: "ai-DEN-ti-fai，第二音节重读",
      exam: "阅读和听力中常考 identify a problem / identify causes，表示找出信息。"
    },
    registration: {
      cn: "登记，注册",
      pronunciation: "re-jis-TRAY-shun，重音靠后",
      exam: "常出现在报名、课程、住宿场景，可能与 enrolment 同义替换。"
    },
    feedback: {
      cn: "反馈，点评",
      pronunciation: "FEED-bak，第一音节重读",
      exam: "写作和口语学习场景常见，注意 individual feedback 表示一对一点评。"
    },
    certificate: {
      cn: "证书，证明",
      pronunciation: "ser-TIF-i-kit，第二音节重读",
      exam: "常与 attendance, completion, qualification 搭配。"
    }
  }
};

const readingPractice = {
  title: "Sleep and Learning",
  passage: [
    "For many years, sleep was treated as a passive state in which the brain simply rested. Recent research, however, suggests that sleep plays an active role in learning. During several stages of sleep, the brain appears to reorganise new information and connect it with older knowledge.",
    "A study at a British university followed one hundred first-year students for six weeks. Participants wore wrist monitors that recorded movement and sleep patterns. They also completed short vocabulary tests every Friday. Students who slept between seven and nine hours most nights generally remembered more words than those whose sleep was irregular.",
    "The researchers did not claim that sleep alone caused higher scores. Students with regular sleep habits were also more likely to attend morning lectures and review notes before class. Nevertheless, the team argued that sleep should be considered part of an effective study routine rather than a reward after work is finished.",
    "Some teachers have begun to change their advice. Instead of encouraging students to study late before an exam, they now recommend shorter review sessions spread across the week. This approach may be especially useful for language learners, who need repeated exposure to vocabulary and grammar structures."
  ],
  questions: [
    {
      id: "r1",
      text: "Earlier views described sleep as a time when the brain was mostly inactive.",
      answer: "True",
      cause: "定位错误",
      explanation: "文章第一段说 sleep was treated as a passive state，题干 mostly inactive 是 passive state 的同义表达。",
      advice: "先定位 earlier views / for many years，再判断题干是否与原文方向一致。"
    },
    {
      id: "r2",
      text: "The British university study lasted for six months.",
      answer: "False",
      cause: "细节遗漏",
      explanation: "原文是 six weeks，不是 six months。",
      advice: "时间、数字、比例要逐字核对，不要只记住 six。"
    },
    {
      id: "r3",
      text: "All students who slept seven to nine hours achieved perfect vocabulary scores.",
      answer: "False",
      cause: "题干理解错误",
      explanation: "原文只说 generally remembered more words，没有说 all，也没有说 perfect scores。",
      advice: "看到 all、always、perfect 这类绝对词，要格外谨慎。"
    },
    {
      id: "r4",
      text: "The wrist monitors measured students' brain activity during sleep.",
      answer: "False",
      cause: "同义替换没看懂",
      explanation: "原文说 wrist monitors recorded movement and sleep patterns，没有记录 brain activity。",
      advice: "不要把 sleep patterns 自动等同于 brain activity，要看设备具体测量对象。"
    },
    {
      id: "r5",
      text: "Teachers are advised to replace late-night cramming with shorter review sessions during the week.",
      answer: "True",
      cause: "定位错误",
      explanation: "最后一段 directly says teachers recommend shorter review sessions spread across the week instead of studying late before an exam。",
      advice: "replace A with B 常对应 instead of A, recommend B。"
    }
  ]
};

const writingTasks = {
  task1: {
    title: "Task 1: 图表描述",
    minutes: 20,
    target: "建议不少于 150 words",
    prompt:
      "The chart below shows the percentage of people in three age groups who used online learning platforms in 2015, 2020 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
  },
  task2: {
    title: "Task 2: 议论文",
    minutes: 40,
    target: "建议不少于 250 words",
    prompt:
      "Some people believe that artificial intelligence will make language learning easier, while others think it may reduce students' ability to learn independently. Discuss both views and give your own opinion."
  }
};

const writingChecklist = [
  {
    id: "structure",
    title: "结构",
    detail: "开头、主体、结尾清楚；每段只有一个中心功能。"
  },
  {
    id: "grammar",
    title: "语法",
    detail: "时态、主谓一致、从句和标点没有明显影响理解的问题。"
  },
  {
    id: "vocabulary",
    title: "词汇",
    detail: "关键词有适度替换，搭配自然，不硬堆高级词。"
  },
  {
    id: "logic",
    title: "逻辑",
    detail: "观点推进有因果、对比或例证，连接词服务内容。"
  },
  {
    id: "response",
    title: "任务回应",
    detail: "Task 1 覆盖主要特征；Task 2 回答题目所有部分。"
  }
];

const speakingBank = {
  part1: [
    {
      question: "Do you prefer studying alone or with other people?",
      cue: [],
      reference:
        "I usually prefer studying alone because I can control my pace and focus on weaker areas. However, I do like discussing difficult questions with classmates after I have tried them myself.",
      expressions: ["control my pace", "focus on weaker areas", "discuss difficult questions"]
    },
    {
      question: "What kind of technology do you use for learning?",
      cue: [],
      reference:
        "I often use online dictionaries, lecture videos and practice timers. They make my study routine more organised, especially when I need quick feedback or repeated practice.",
      expressions: ["study routine", "quick feedback", "repeated practice"]
    },
    {
      question: "Is it easy for you to concentrate when you study?",
      cue: [],
      reference:
        "It depends on the environment. If my desk is tidy and my phone is away, I can concentrate for a fairly long time. Noise and constant messages are the biggest distractions for me.",
      expressions: ["It depends on the environment", "a fairly long time", "the biggest distractions"]
    }
  ],
  part2: [
    {
      question: "Describe a skill you would like to improve.",
      cue: [
        "what the skill is",
        "why you want to improve it",
        "how you plan to practise",
        "and explain how it may help you in the future"
      ],
      reference:
        "A skill I would like to improve is public speaking. I can explain ideas clearly in writing, but I sometimes become nervous when I speak in front of a group. To improve, I plan to record short talks, listen to my pronunciation and ask friends for feedback. I think this skill will help me in university seminars and future job interviews.",
      expressions: ["become nervous", "record short talks", "ask for feedback", "future job interviews"]
    },
    {
      question: "Describe a quiet place where you like to study.",
      cue: [
        "where it is",
        "what it looks like",
        "what you usually do there",
        "and explain why it helps you study"
      ],
      reference:
        "The quiet place I like most is a corner of the public library near my home. It has large windows, simple wooden desks and very little noise. I usually do reading practice there because the atmosphere helps me stay focused. It feels separate from daily distractions, so I can work for longer periods.",
      expressions: ["large windows", "stay focused", "daily distractions", "longer periods"]
    }
  ],
  part3: [
    {
      question: "How has technology changed the way people learn languages?",
      cue: [],
      reference:
        "Technology has made language learning more flexible and personalised. Learners can access authentic materials, record their pronunciation and review vocabulary through spaced repetition. The main challenge is that students still need discipline, because apps cannot replace consistent effort.",
      expressions: ["flexible and personalised", "authentic materials", "spaced repetition", "consistent effort"]
    },
    {
      question: "Do you think exams are a fair way to measure language ability?",
      cue: [],
      reference:
        "Exams can measure some parts of language ability fairly well, such as reading accuracy and writing organisation. But they may not fully reflect communication skills in real situations. A balanced system should include both exams and practical tasks.",
      expressions: ["measure fairly well", "real situations", "a balanced system", "practical tasks"]
    }
  ]
};

const speakingDurations = {
  part1: { prep: 15, answer: 45 },
  part2: { prep: 60, answer: 120 },
  part3: { prep: 20, answer: 90 }
};

let readingSeconds = 20 * 60;
let readingTimerId = null;
let writingSeconds = writingTasks.task1.minutes * 60;
let writingTimerId = null;
let currentWritingTask = "task1";
let currentSpeakingPart = "part1";
let currentSpeakingItem = speakingBank.part1[0];
let prepSeconds = 15;
let answerSeconds = 45;
let prepTimerId = null;
let answerTimerId = null;
let audioTimerId = null;
let audioElapsed = 0;

document.addEventListener("DOMContentLoaded", () => {
  bindNavigation();
  renderHomeTasks();
  renderListening();
  renderReading();
  renderWriting();
  renderSpeaking("part1");
  renderMistakes();
  updateMistakeCount();
  restoreEssayDraft();
});

function bindNavigation() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === viewId);
  });

  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewId);
  });

  if (viewId === "mistakes") {
    renderMistakes();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHomeTasks() {
  const saved = readJson(STORAGE_KEYS.tasks, {});
  const list = document.getElementById("today-task-list");

  list.innerHTML = todayTasks
    .map((task) => {
      const checked = saved[task.id] ? "checked" : "";
      return `
        <label class="task-item">
          <input type="checkbox" data-task-id="${task.id}" ${checked}>
          <span>
            <strong>${task.title}</strong>
            <span>${task.detail}</span>
          </span>
        </label>
      `;
    })
    .join("");

  list.querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", () => {
      saved[input.dataset.taskId] = input.checked;
      localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(saved));
      updateTaskProgress();
    });
  });

  updateTaskProgress();
}

function updateTaskProgress() {
  const saved = readJson(STORAGE_KEYS.tasks, {});
  const done = todayTasks.filter((task) => saved[task.id]).length;
  document.getElementById("task-progress").textContent = `${done}/${todayTasks.length} 完成`;
}

function renderListening() {
  document.getElementById("listening-context").textContent = listeningPractice.context;

  const form = document.getElementById("listening-form");
  form.innerHTML = listeningPractice.questions
    .map((question, index) => `
      <div class="question-card">
        <label for="${question.id}">${index + 1}. ${question.text}</label>
        <input id="${question.id}" name="${question.id}" autocomplete="off" placeholder="请输入答案">
      </div>
    `)
    .join("");

  document.getElementById("submit-listening").addEventListener("click", submitListening);
  document.getElementById("reset-listening").addEventListener("click", resetListening);
  document.getElementById("play-listening").addEventListener("click", playListeningAudio);
  document.getElementById("stop-listening").addEventListener("click", stopListeningAudio);
}

function submitListening(event) {
  event.preventDefault();
  stopListeningAudio();

  const answers = new FormData(document.getElementById("listening-form"));
  let correctCount = 0;
  const review = [];

  listeningPractice.questions.forEach((question, index) => {
    const userAnswer = String(answers.get(question.id) || "");
    const isCorrect = question.answer.some((answer) => normalizeAnswer(answer) === normalizeAnswer(userAnswer));

    if (isCorrect) {
      correctCount += 1;
    } else {
      saveMistake({
        source: "听力训练",
        type: question.type,
        question: `${index + 1}. ${question.text}`,
        userAnswer: userAnswer || "未作答",
        correctAnswer: question.answer[0],
        reason: "听音定位或细节记录错误",
        advice: question.advice
      });
    }

    review.push({
      index: index + 1,
      question,
      userAnswer: userAnswer || "未作答",
      correctAnswer: question.answer[0],
      isCorrect
    });
  });

  const result = document.getElementById("listening-result");
  result.classList.remove("hidden");
  result.innerHTML = `
    <p class="score-line">得分：${correctCount}/${listeningPractice.questions.length}</p>
    <div class="answer-review">
      ${review
        .map((item) => `
          <div class="review-item ${item.isCorrect ? "correct" : "wrong"}">
            <strong>${item.index}. ${item.isCorrect ? "正确" : "错误"}</strong>
            <span>你的答案：${escapeHtml(item.userAnswer)}；正确答案：${escapeHtml(item.correctAnswer)}</span>
          </div>
        `)
        .join("")}
    </div>
  `;

  renderTranscript();
  showToast(correctCount === review.length ? "听力全对，继续保持。" : "错题已保存到错题本。");
  updateMistakeCount();
}

function resetListening(event) {
  event.preventDefault();
  document.getElementById("listening-form").reset();
  document.getElementById("listening-result").classList.add("hidden");
  document.getElementById("transcript-panel").classList.add("hidden");
  document.getElementById("word-detail").classList.add("hidden");
  stopListeningAudio();
}

function renderTranscript() {
  const transcriptPanel = document.getElementById("transcript-panel");
  const transcriptElement = document.getElementById("listening-transcript");
  const vocabularyWords = Object.keys(listeningPractice.vocabulary);
  const wordsPattern = new RegExp(`\\b(${vocabularyWords.join("|")})\\b`, "gi");

  transcriptElement.innerHTML = escapeHtml(listeningPractice.transcript).replace(wordsPattern, (match) => {
    const key = match.toLowerCase();
    return `<button class="vocab-word" data-word="${key}">${match}</button>`;
  });

  transcriptElement.querySelectorAll(".vocab-word").forEach((button) => {
    button.addEventListener("click", () => showWordDetail(button.dataset.word));
  });

  transcriptPanel.classList.remove("hidden");
}

function showWordDetail(word) {
  const info = listeningPractice.vocabulary[word];
  const detail = document.getElementById("word-detail");

  detail.innerHTML = `
    <h4>${word}</h4>
    <p><strong>中文意思：</strong>${info.cn}</p>
    <p><strong>发音提示：</strong>${info.pronunciation}</p>
    <p><strong>雅思常见考法：</strong>${info.exam}</p>
  `;
  detail.classList.remove("hidden");
}

function playListeningAudio() {
  stopListeningAudio(false);
  audioElapsed = 0;
  updateAudioProgress();

  if ("speechSynthesis" in window) {
    const utterance = new SpeechSynthesisUtterance(listeningPractice.transcript);
    utterance.lang = "en-US";
    utterance.rate = 0.88;
    utterance.onend = () => stopListeningAudio(false);
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  } else {
    showToast("当前浏览器不支持语音朗读，仍可完成题目训练。");
  }

  audioTimerId = setInterval(() => {
    audioElapsed += 1;
    updateAudioProgress();
    if (audioElapsed >= listeningPractice.duration) {
      stopListeningAudio(false);
    }
  }, 1000);
}

function stopListeningAudio(cancelSpeech = true) {
  if (audioTimerId) {
    clearInterval(audioTimerId);
    audioTimerId = null;
  }

  if (cancelSpeech && "speechSynthesis" in window) {
    speechSynthesis.cancel();
  }
}

function updateAudioProgress() {
  const percent = Math.min(100, (audioElapsed / listeningPractice.duration) * 100);
  document.getElementById("audio-progress").style.width = `${percent}%`;
  document.getElementById("audio-time").textContent = formatTime(audioElapsed);
}

function renderReading() {
  document.getElementById("reading-passage-title").textContent = readingPractice.title;
  document.getElementById("reading-passage").innerHTML = readingPractice.passage
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  document.getElementById("reading-form").innerHTML = readingPractice.questions
    .map((question, index) => `
      <div class="question-card">
        <label>${index + 1}. ${question.text}</label>
        <div class="question-options">
          ${["True", "False", "Not Given"]
            .map((option) => `
              <label>
                <input type="radio" name="${question.id}" value="${option}">
                ${option}
              </label>
            `)
            .join("")}
        </div>
      </div>
    `)
    .join("");

  document.getElementById("start-reading").addEventListener("click", startReadingTimer);
  document.getElementById("pause-reading").addEventListener("click", pauseReadingTimer);
  document.getElementById("reset-reading").addEventListener("click", resetReadingTimer);
  document.getElementById("submit-reading").addEventListener("click", submitReading);
  document.getElementById("clear-reading").addEventListener("click", clearReadingAnswers);
  updateReadingTimer();
}

function startReadingTimer() {
  if (readingTimerId) return;

  readingTimerId = setInterval(() => {
    readingSeconds -= 1;
    updateReadingTimer();

    if (readingSeconds <= 0) {
      pauseReadingTimer();
      showToast("阅读计时结束，请尽快提交答案。");
    }
  }, 1000);
}

function pauseReadingTimer() {
  clearInterval(readingTimerId);
  readingTimerId = null;
}

function resetReadingTimer() {
  pauseReadingTimer();
  readingSeconds = 20 * 60;
  updateReadingTimer();
}

function updateReadingTimer() {
  document.getElementById("reading-timer").textContent = formatTime(readingSeconds);
}

function submitReading(event) {
  event.preventDefault();
  pauseReadingTimer();

  const form = new FormData(document.getElementById("reading-form"));
  let correctCount = 0;
  const review = readingPractice.questions.map((question, index) => {
    const userAnswer = String(form.get(question.id) || "未作答");
    const isCorrect = userAnswer === question.answer;

    if (isCorrect) {
      correctCount += 1;
    } else {
      saveMistake({
        source: "阅读训练",
        type: `Reading - ${question.cause}`,
        question: `${index + 1}. ${question.text}`,
        userAnswer,
        correctAnswer: question.answer,
        reason: question.cause,
        advice: question.advice
      });
    }

    return {
      index: index + 1,
      question,
      userAnswer,
      isCorrect
    };
  });

  const result = document.getElementById("reading-result");
  result.classList.remove("hidden");
  result.innerHTML = `
    <div class="section-title">
      <h3>阅读判分结果</h3>
      <span>${correctCount}/${readingPractice.questions.length}</span>
    </div>
    <div class="result-content">
      <p class="score-line">得分：${correctCount}/${readingPractice.questions.length}</p>
      <div class="answer-review">
        ${review
          .map((item) => `
            <div class="review-item ${item.isCorrect ? "correct" : "wrong"}">
              <strong>${item.index}. ${item.isCorrect ? "正确" : "错误"}：正确答案 ${item.question.answer}</strong>
              <span>你的答案：${item.userAnswer}</span>
              <p><strong>错因分析：</strong>${item.isCorrect ? "无" : item.question.cause}</p>
              <p>${item.question.explanation}</p>
            </div>
          `)
          .join("")}
      </div>
    </div>
  `;

  showToast(correctCount === review.length ? "阅读全对，定位很稳。" : "阅读错题与错因已保存。");
  updateMistakeCount();
}

function clearReadingAnswers(event) {
  event.preventDefault();
  document.getElementById("reading-form").reset();
  document.getElementById("reading-result").classList.add("hidden");
}

function renderWriting() {
  document.querySelectorAll(".task-tab").forEach((button) => {
    button.addEventListener("click", () => {
      currentWritingTask = button.dataset.task;
      document.querySelectorAll(".task-tab").forEach((item) => {
        item.classList.toggle("active", item === button);
      });
      pauseWritingTimer();
      writingSeconds = writingTasks[currentWritingTask].minutes * 60;
      updateWritingPrompt();
      updateWritingTimer();
    });
  });

  document.getElementById("start-writing").addEventListener("click", startWritingTimer);
  document.getElementById("pause-writing").addEventListener("click", pauseWritingTimer);
  document.getElementById("reset-writing").addEventListener("click", resetWritingTimer);

  document.getElementById("essay-input").addEventListener("input", () => {
    updateWordCount();
    localStorage.setItem(STORAGE_KEYS.essayDraft, document.getElementById("essay-input").value);
  });

  renderChecklist();
  updateWritingPrompt();
  updateWritingTimer();
  updateWordCount();
}

function updateWritingPrompt() {
  const task = writingTasks[currentWritingTask];
  document.getElementById("writing-prompt").innerHTML = `
    <h3>${task.title}</h3>
    <p>${task.prompt}</p>
  `;
  document.getElementById("target-count").textContent = task.target;
}

function startWritingTimer() {
  if (writingTimerId) return;

  writingTimerId = setInterval(() => {
    writingSeconds -= 1;
    updateWritingTimer();

    if (writingSeconds <= 0) {
      pauseWritingTimer();
      showToast("写作计时结束，可以开始自查。");
    }
  }, 1000);
}

function pauseWritingTimer() {
  clearInterval(writingTimerId);
  writingTimerId = null;
}

function resetWritingTimer() {
  pauseWritingTimer();
  writingSeconds = writingTasks[currentWritingTask].minutes * 60;
  updateWritingTimer();
}

function updateWritingTimer() {
  document.getElementById("writing-timer").textContent = formatTime(writingSeconds);
}

function renderChecklist() {
  const list = document.getElementById("writing-checklist");
  list.innerHTML = writingChecklist
    .map((item) => `
      <label class="check-item">
        <input type="checkbox" data-check-id="${item.id}">
        <span>
          <strong>${item.title}</strong>
          <span>${item.detail}</span>
        </span>
      </label>
    `)
    .join("");

  list.querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", updateChecklistProgress);
  });
}

function updateChecklistProgress() {
  const total = writingChecklist.length;
  const checked = document.querySelectorAll("#writing-checklist input:checked").length;
  document.getElementById("checklist-progress").textContent = `${checked}/${total}`;
}

function updateWordCount() {
  const text = document.getElementById("essay-input").value.trim();
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  document.getElementById("word-count").textContent = `${words} words`;
}

function restoreEssayDraft() {
  const draft = localStorage.getItem(STORAGE_KEYS.essayDraft);
  if (draft) {
    document.getElementById("essay-input").value = draft;
    updateWordCount();
  }
}

function renderSpeaking(part) {
  currentSpeakingPart = part;
  currentSpeakingItem = randomFrom(speakingBank[part]);

  document.querySelectorAll(".part-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.part === part);
    button.onclick = () => renderSpeaking(button.dataset.part);
  });

  document.getElementById("random-speaking").onclick = () => renderSpeaking(currentSpeakingPart);
  document.getElementById("start-prep").onclick = startPrepTimer;
  document.getElementById("start-answer").onclick = startAnswerTimer;

  setSpeakingDurations(part);
  resetSpeakingIntervals();

  const cueList = currentSpeakingItem.cue.length
    ? `<ul>${currentSpeakingItem.cue.map((cue) => `<li>${cue}</li>`).join("")}</ul>`
    : "";

  document.getElementById("speaking-question").innerHTML = `
    <h3>${part.toUpperCase()} 题目</h3>
    <p>${currentSpeakingItem.question}</p>
    ${cueList}
  `;

  document.getElementById("speaking-reference").innerHTML = `
    <div>
      <h4>参考答案</h4>
      <p>${currentSpeakingItem.reference}</p>
    </div>
    <div>
      <h4>可替换高级表达</h4>
      <ul>${currentSpeakingItem.expressions.map((expression) => `<li>${expression}</li>`).join("")}</ul>
    </div>
  `;
}

function setSpeakingDurations(part) {
  const duration = speakingDurations[part];
  prepSeconds = duration.prep;
  answerSeconds = duration.answer;

  updateSpeakingTimers();
}

function startPrepTimer() {
  if (prepSeconds <= 0) {
    prepSeconds = speakingDurations[currentSpeakingPart].prep;
  }

  clearInterval(prepTimerId);
  prepTimerId = setInterval(() => {
    prepSeconds -= 1;
    updateSpeakingTimers();

    if (prepSeconds <= 0) {
      clearInterval(prepTimerId);
      prepTimerId = null;
      showToast("准备时间结束，开始组织回答。");
    }
  }, 1000);
}

function startAnswerTimer() {
  if (answerSeconds <= 0) {
    answerSeconds = speakingDurations[currentSpeakingPart].answer;
  }

  clearInterval(answerTimerId);
  answerTimerId = setInterval(() => {
    answerSeconds -= 1;
    updateSpeakingTimers();

    if (answerSeconds <= 0) {
      clearInterval(answerTimerId);
      answerTimerId = null;
      showToast("回答时间结束，可以查看参考表达。");
    }
  }, 1000);
}

function resetSpeakingIntervals() {
  clearInterval(prepTimerId);
  clearInterval(answerTimerId);
  prepTimerId = null;
  answerTimerId = null;
}

function updateSpeakingTimers() {
  document.getElementById("prep-timer").textContent = formatTime(prepSeconds);
  document.getElementById("answer-timer").textContent = formatTime(answerSeconds);
}

function saveMistake(item) {
  const mistakes = readJson(STORAGE_KEYS.mistakes, []);
  const id = `${item.source}-${item.question}-${item.correctAnswer}`;
  const filtered = mistakes.filter((mistake) => mistake.id !== id);

  filtered.unshift({
    ...item,
    id,
    savedAt: new Date().toLocaleString("zh-CN")
  });

  localStorage.setItem(STORAGE_KEYS.mistakes, JSON.stringify(filtered.slice(0, 80)));
}

function renderMistakes() {
  const mistakes = readJson(STORAGE_KEYS.mistakes, []);
  const list = document.getElementById("mistake-list");
  document.getElementById("mistake-summary").textContent = `${mistakes.length} 条`;

  if (!mistakes.length) {
    list.innerHTML = `
      <div class="mistake-empty">
        暂无错题。完成听力或阅读训练后，系统会自动把做错的题保存在这里。
      </div>
    `;
  } else {
    list.innerHTML = mistakes
      .map((mistake) => `
        <article class="mistake-card">
          <div>
            <span class="mistake-type">${mistake.type}</span>
            <p>${mistake.savedAt}</p>
          </div>
          <div>
            <h4>${escapeHtml(mistake.question)}</h4>
            <p><strong>你的答案：</strong>${escapeHtml(mistake.userAnswer)}</p>
            <p><strong>正确答案：</strong>${escapeHtml(mistake.correctAnswer)}</p>
            <p><strong>错题类型：</strong>${escapeHtml(mistake.reason)}</p>
            <p><strong>复习建议：</strong>${escapeHtml(mistake.advice)}</p>
          </div>
          <button class="delete-mistake" data-id="${mistake.id}">删除</button>
        </article>
      `)
      .join("");

    list.querySelectorAll(".delete-mistake").forEach((button) => {
      button.addEventListener("click", () => deleteMistake(button.dataset.id));
    });
  }

  document.getElementById("clear-mistakes").onclick = clearMistakes;
  updateMistakeCount();
}

function deleteMistake(id) {
  const mistakes = readJson(STORAGE_KEYS.mistakes, []);
  localStorage.setItem(
    STORAGE_KEYS.mistakes,
    JSON.stringify(mistakes.filter((mistake) => mistake.id !== id))
  );
  renderMistakes();
  showToast("已删除这条错题。");
}

function clearMistakes() {
  const mistakes = readJson(STORAGE_KEYS.mistakes, []);
  if (!mistakes.length) return;

  localStorage.removeItem(STORAGE_KEYS.mistakes);
  renderMistakes();
  showToast("错题本已清空。");
}

function updateMistakeCount() {
  const mistakes = readJson(STORAGE_KEYS.mistakes, []);
  document.getElementById("mistake-count").textContent = String(mistakes.length);
}

function normalizeAnswer(answer) {
  return String(answer)
    .trim()
    .toLowerCase()
    .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "")
    .replace(/\s+/g, " ");
}

function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = String(Math.floor(safeSeconds / 60)).padStart(2, "0");
  const seconds = String(safeSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function randomFrom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2600);
}
