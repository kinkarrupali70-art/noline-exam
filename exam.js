let questions = [
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "table", "body", "varlet"],
        answer: "var"
    },
    {
        question: "What is the full form of HTML?",
        options: [
            "Hypertext Markup Language",
            "Hypertext Machine Language",
            "Hypertextt Markup Language",
            "Hypertext markup"
        ],
        answer: "Hypertext Markup Language"
    },
    {
        question: "Which company created JavaScript?",
        options: ["apple", "google", "microsoft", "netscape"],
        answer: "netscape"
    }
];

let currentQuestion = 0;
let score = 0;

displayQuestions();

function displayQuestions() {
    let q = questions[currentQuestion];

    document.getElementById("question").innerText =
        "Q" + (currentQuestion + 1) + ". " + q.question;

    let output = "";

    q.options.forEach(function(option) {

        output += `
            <label class="flex items-center gap-3 border border-gray-400 rounded-lg p-2 mb-2 cursor-pointer hover:bg-red-50 transition">
                <input 
                    type="radio"
                    name="option"
                    value="${option}"
                    class="w-4 h-4"
                >
                <span class="text-gray-800">
                    ${option}
                </span>

            </label>
        `;
    });

    document.getElementById("options").innerHTML = output;
}

function nextQuestion() {
    let selected = document.querySelector(
        "input[name='option']:checked"
    );

    if (selected == null) {
        alert("Please select an option");
        return;
    }
    if (selected.value == questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        displayQuestions();

    } 
    else {
        document.getElementById("question").innerHTML =
            "Quiz has completed";

        document.getElementById("options").innerHTML = "";

        document.getElementById("score").innerHTML =
            "Your score is " + score + " out of " + questions.length;

        document.getElementById("nextBtn").style.display = "none";
    }
}

document.getElementById("nextBtn").addEventListener(
    "click",
    nextQuestion
);