const numbersEl = document.getElementById("numbers");
const answersEl = document.getElementById("answers");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");

let a, b;

function getNumber() {
    return Math.floor(Math.random() * 7 + 2);
}

function loadQuestion() {
    resultEl.textContent = "";
    nextBtn.classList.add("hidden");
    answersEl.innerHTML = "";

    a = getNumber();
    b = getNumber();

    numbersEl.innerHTML = `${a} • ${b}`

    addOptions();
}

function addOptions() {
    const options = [a * b];

    while (options.length < 4) {
        const option = getNumber() * getNumber();
        if (options.includes(option)) {
            continue;
        }
        options.push(option);
    }
    options.sort(() => (Math.random() >= 0.5 ? 1 : -1));

    options.forEach((option) => {
        const btn = document.createElement("div");
        btn.className = "answer";
        btn.textContent = option;
        btn.onclick = () => checkAnswer(btn, option);
        answersEl.appendChild(btn);
    });
}

function checkAnswer(btn, value) {
    const answers = document.querySelectorAll(".answer");
    const goodAnswers = ["Отлично! 👍", "Умница! ❤️", "Правильно! 🎉"];
    const badAnswers = [
        "Неправильно 😢",
        "Попробуй ещё! 🩹",
        "Ничего, в следующий раз получится лучше! ☀️",
    ];

    answers.forEach((a) => (a.onclick = null));

    if (value == a * b) {
        btn.classList.add("correct");
        resultEl.textContent =
            goodAnswers[Math.floor(Math.random() * goodAnswers.length)];
    } else {
        btn.classList.add("wrong");
        resultEl.textContent =
            badAnswers[Math.floor(Math.random() * badAnswers.length)];

        answers.forEach((a) => {
            if (a.textContent == a * b) {
                a.classList.add("correct");
            }
        });
    }

    nextBtn.classList.remove("hidden");
}

nextBtn.onclick = loadQuestion;

loadQuestion();

function applyThemeByTime() {
    const hour = new Date().getHours();

    if (hour >= 20 || hour < 7) {
        document.body.classList.add("dark-theme");
    } else {
        document.body.classList.remove("dark-theme");
    }
}

applyThemeByTime();
