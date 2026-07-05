const questions = [
    {
        question: "What is HTTP stand for?",
        answers: [
            { Text: "Hello Text To Personal", correct: false},
            { Text: "Hypertext Transfer Protocol", correct: true},
            { Text: "Help To Take Photo", correct: false},
            { Text: "Hypertext Terminal Protocol", correct: false}
        ]
    },
    {
        question: "How many types of the Web Services?",
        answers: [
            { Text: "1", correct: false},
            { Text: "2", correct: true},
            { Text: "3", correct: false},
            { Text: "4", correct: false}
        ]
    },
    {
        question: "What is the most programming language that use best for Full-stack web apps,APIs?",
        answers: [
            { Text: "Python + Django", correct: false},
            { Text: "PHP + Larabel", correct: false},
            { Text: "Java + Spring Boot", correct: false},
            { Text: "Node.js + Express.js", correct: true}
        ]
    },
    {
        question: "What does SDLC stand for?",
        answers: [
            { Text: "Software Design Logic Code", correct: false},
            { Text: "Software Development Life Cycle", correct: true},
            { Text: "System Development Language Code", correct: false},
            { Text: "Software Data Link Control", correct: false}
        ]
    },
    {
        question: "Which language is mainly used to style a web page?",
        answers: [
            { Text: "HTML", correct: false},
            { Text: "CSS", correct: true},
            { Text: "JavaScript", correct: false},
            { Text: "SQL", correct: false}
        ]
    },
    {
        question: "Which phase comes after coding in the Software Development Life Cycle?",
        answers: [
            { Text: "Planning", correct: false},
            { Text: "Design", correct: false},
            { Text: "Testing", correct: true},
            { Text: "Maintenance", correct: false}
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.Text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });

}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === "true";
    if(isCorrect){
        selectBtn.classList.add("correct");
        score++;
    }else{
        selectBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `Your scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Start Again";
    nextButton.style.display = "block";
}
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}
nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }

});
startQuiz();
