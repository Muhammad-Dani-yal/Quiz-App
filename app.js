var currentUser = "";
var selectedAnswers = {};

var quizQuestions = [
    {
        question: "What is the capital city of Pakistan?",
        options: ["Lahore", "Karachi", "Islamabad", "Peshawar"],
        answer: "Islamabad"
    },
    {
        question: "Which city is known as the City of Lights in Pakistan?",
        options: ["Lahore", "Karachi", "Multan", "Quetta"],
        answer: "Karachi"
    },
    {
        question: "What is the national language of Pakistan?",
        options: ["Punjabi", "Urdu", "Sindhi", "Pashto"],
        answer: "Urdu"
    },
    {
        question: "Who is known as the founder of Pakistan?",
        options: ["Allama Iqbal", "Liaquat Ali Khan", "Quaid-e-Azam", "Fatima Jinnah"],
        answer: "Quaid-e-Azam"
    },
    {
        question: "On which date is Pakistan's Independence Day celebrated?",
        options: ["14 August", "23 March", "25 December", "6 September"],
        answer: "14 August"
    },
    {
        question: "Which is the largest province of Pakistan by area?",
        options: ["Punjab", "Sindh", "Balochistan", "Khyber Pakhtunkhwa"],
        answer: "Balochistan"
    },
    {
        question: "What is the national animal of Pakistan?",
        options: ["Markhor", "Lion", "Snow Leopard", "Deer"],
        answer: "Markhor"
    },
    {
        question: "Which famous mountain K2 is located in Pakistan?",
        options: ["Himalaya", "Karakoram", "Hindu Kush", "Safed Koh"],
        answer: "Karakoram"
    },
    {
        question: "Which city is the capital of Punjab province?",
        options: ["Faisalabad", "Rawalpindi", "Lahore", "Sialkot"],
        answer: "Lahore"
    },
    {
        question: "Which day is celebrated in Pakistan on 23 March?",
        options: ["Defence Day", "Pakistan Day", "Labour Day", "Iqbal Day"],
        answer: "Pakistan Day"
    }
];

function getElement(id) {
    return document.getElementById(id);
}

function showMessage(message, type) {
    var box = getElement("messageBox");

    box.className = "message-box show";

    if (type === "error") {
        box.className += " error";
    } else if (type === "success") {
        box.className += " success";
    } else {
        box.className += " info";
    }

    box.innerHTML = message;
}

function showScreen(screenId) {
    var screens = document.getElementsByClassName("screen");
    var i;

    for (i = 0; i < screens.length; i++) {
        screens[i].className = "screen";
    }

    getElement(screenId).className = "screen active";
}

function saveUserAndStartQuiz() {
    var userInput = getElement("userInput").value.replace(/^\s+|\s+$/g, "");

    if (userInput === "") {
        showMessage("Please enter your full name or email.", "error");
        return;
    }

    currentUser = userInput;
    getElement("summaryName").innerHTML = userInput;
    getElement("summaryEmail").innerHTML = "Ready for quiz";
    getElement("userSummary").className = "user-summary";

    showScreen("quizSection");
    showMessage("Welcome " + currentUser + ". Start answering the quiz.", "success");
}

function renderQuiz() {
    var quizContainer = getElement("quizContainer");
    var i;
    var j;
    var questionBox;
    var title;
    var optionLabel;
    var radio;
    var optionText;

    quizContainer.innerHTML = "";

    for (i = 0; i < quizQuestions.length; i++) {
        questionBox = document.createElement("div");
        questionBox.className = "question-box";

        title = document.createElement("h3");
        title.innerHTML = (i + 1) + ". " + quizQuestions[i].question;
        questionBox.appendChild(title);

        for (j = 0; j < quizQuestions[i].options.length; j++) {
            optionLabel = document.createElement("label");
            optionLabel.className = "option";

            radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "question_" + i;
            radio.value = quizQuestions[i].options[j];
            radio.setAttribute("data-index", i);
            radio.onclick = saveAnswer;

            optionText = document.createElement("span");
            optionText.innerHTML = quizQuestions[i].options[j];

            optionLabel.appendChild(radio);
            optionLabel.appendChild(optionText);
            questionBox.appendChild(optionLabel);
        }

        quizContainer.appendChild(questionBox);
    }

    updateQuizCount();
}

function saveAnswer() {
    var index = this.getAttribute("data-index");
    selectedAnswers[index] = this.value;
    updateQuizCount();
}

function updateQuizCount() {
    var count = 0;
    var key;

    for (key in selectedAnswers) {
        if (selectedAnswers.hasOwnProperty(key) && selectedAnswers[key]) {
            count++;
        }
    }

    getElement("quizMeta").innerHTML = count + " / " + quizQuestions.length + " answered";
}

function submitQuiz() {
    var score = 0;
    var wrong = 0;
    var i;
    var userAnswer;

    for (i = 0; i < quizQuestions.length; i++) {
        userAnswer = selectedAnswers[i];

        if (userAnswer === quizQuestions[i].answer) {
            score++;
        } else {
            wrong++;
        }
    }

    getElement("scoreValue").innerHTML = score + "/" + quizQuestions.length;
    getElement("correctValue").innerHTML = score;
    getElement("wrongValue").innerHTML = wrong;

    if (score >= 8) {
        getElement("resultTitle").innerHTML = "Excellent Work!";
        getElement("resultText").innerHTML = currentUser + ", you did a great job in the Pakistan quiz.";
    } else if (score >= 5) {
        getElement("resultTitle").innerHTML = "Good Job!";
        getElement("resultText").innerHTML = currentUser + ", your result is good. Keep practicing.";
    } else {
        getElement("resultTitle").innerHTML = "Keep Practicing!";
        getElement("resultText").innerHTML = currentUser + ", try again and improve your score.";
    }

    showScreen("resultSection");
    showMessage("Quiz submitted successfully.", "success");
}

function restartQuiz() {
    selectedAnswers = {};
    renderQuiz();
    showScreen("quizSection");
    showMessage("Quiz restarted.", "info");
}

function addEvents() {
    getElement("nextBtn").onclick = saveUserAndStartQuiz;
    getElement("submitBtn").onclick = submitQuiz;
    getElement("restartBtn").onclick = restartQuiz;
}

function startApp() {
    renderQuiz();
    addEvents();
}

startApp();
