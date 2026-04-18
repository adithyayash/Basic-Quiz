const quizdata = [
    {
        question: "In which year was the Mysore State renamed to Karnataka?",
        options: ["1956", "1963", "1973", "1980"],
        answer: "1973"
    },
    {
        question: "Which city is famously referred to as the Silicon Valley of India?",
        options: ["Mysuru", "Bengaluru", "Hubballi", "Mangaluru"],
        answer: "Bengaluru"
    },
    {
        question: "Who is the author of the Karnataka state anthem, Jaya Bharata Jananiya Tanujate?",
        options: ["Govinda Pai", "D.R.Bendre", "Kuvempu", "Shivaram Karanth"],
        answer: "Kuvempu"
    },
    {
        question: "Which river is widely known as the lifeline of Karnataka?",
        options: ["Krishna", "Tungabhadra", "Kaveri", "Sharavathi"],
        answer: "Kaveri"
    },
    {
        question: "Hampi, a UNESCO World Heritage Site in Karnataka, was the capital of which ancient empire?",
        options: ["Chalukya", "Hoysala", "Vijayanagar", "Rashtrakuta"],
        answer: "Vijayanagar"
    },
    {
        question: "Who is revered as the Father of Karnataka Unification (Karnataka Ekikarana)?",
        options: ["S.Nijalingappa", "Aluru  Venkata Rao", "Kengal Hanumanthayya", "Devaraj Urs"],
        answer: "Aluru  Venkata Rao"
    },
    {
        question: "What is the official state tree of Karnataka?",
        options: ["Tea", "Sandalwood", "Banyan", "Neem"],
        answer: "Sandalwood"
    },
    {
        question: "The Chitradurga Fort is locally famous as Elusuttina Kote What does this mean?",
        options: ["Seven-ringed Fort", "Fort of Seven Hills", "Unconquerable Fort", "Fort of Seven Kings"],
        answer: "Seven-ringed Fort"
    },
    {
        question: "Which historical heroine is celebrated for killing soldiers with a pestle (Onake) in Chitradurga?",
        options: ["Kittur Chennamma", "Onake Obavva", "Rani Abbakka", "Belavadi Mallamma"],
        answer: "Onake Obavva"
    },
    {
        question: "The ancient archaeological site Chandravalli, known for its caves and Iron Age history, is located in which district?",
        options: ["Ballari", "Chitradurga", "Davanagere", "Shivamogga"],
        answer: "Chitradurga"
    }
];

const questionNumberEl = document.getElementById("question-number");
const questionEl = document.getElementById("question");
const optionEl = document.querySelectorAll(".option");
const timerEl = document.getElementById("timer");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

let currentquestion = 0;
let score = 0;
let timeleft = 15;
let timer;
let answerselected = false;

function loadquestion() {
    const { question, options } = quizdata[currentquestion];

    questionNumberEl.textContent = `Question ${currentquestion + 1} of ${quizdata.length}`;
    questionEl.textContent = question;

    optionEl.forEach((option, index) => {
        option.textContent = options[index];
        option.classList.remove("correct", "incorrect");
        option.disabled = false;
        option.onclick = () => selectoption(option);
    });

    answerselected = false;
    nextBtn.disabled = true;
    starttimer();
}

function selectoption(option) {
    if (answerselected) return;

    answerselected = true;
    clearInterval(timer);

    const selectedanswer = option.textContent;
    const correctanswer = quizdata[currentquestion].answer;

    optionEl.forEach(opt => opt.disabled = true);

    if (selectedanswer === correctanswer) {
        score++;
        option.classList.add("correct");
    } else {
        option.classList.add("incorrect");
        optionEl.forEach(opt => {
            if (opt.textContent === correctanswer) {
                opt.classList.add("correct");
            }
        });
    }

    nextBtn.disabled = false;
}

function loadnextquestion() {
    clearInterval(timer);

    if (currentquestion < quizdata.length - 1) {
        currentquestion++;
        loadquestion();
    } else {
        showresult();
    }
}

nextBtn.addEventListener("click", loadnextquestion);

function starttimer() {
    timeleft = 15;
    timerEl.textContent = `Time left: ${timeleft}s`;

    timer = setInterval(() => {
        timeleft--;
        timerEl.textContent = `Time left: ${timeleft}s`;

        if (timeleft === 0) {
            clearInterval(timer);
            optionEl.forEach(option => option.disabled = true);
            nextBtn.disabled = false;
        }
    }, 1000);
}

function showresult() {
    document.getElementById("quiz").classList.add("hide");
    resultEl.classList.remove("hide");
    scoreEl.textContent = `${score} / ${quizdata.length}`;
}

loadquestion();
