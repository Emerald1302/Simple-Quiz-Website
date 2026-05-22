const questions = [//Creates a list of quiz questions
  {
    question: "Which ingredient creates a blurring, pore-filling effect in primers?",
    answers: [
      { text: "Dimethicone", correct: true },
      { text: "Niacinamide", correct: false },
      { text: "Squalane", correct: false },
      { text: "Panthenol", correct: false }
    ]
  },
  {
    question: "Which brand launched the first successful cushion foundation?",
    answers: [
      { text: "Lancôme", correct: false },
      { text: "Amorepacific", correct: true },
      { text: "Estée Lauder", correct: false },
      { text: "Shiseido", correct: false }
    ]
  },
  {
    question: "Why is alcohol denat used in long-wear makeup?",
    answers: [
      { text: "Deep hydration", correct: false },
      { text: "Faster drying & longer wear", correct: true },
      { text: "Larger pigment size", correct: false },
      { text: "Prevents oxidation", correct: false }
    ]
  },
  {
    question: "Which technique reshapes the face using light and shadow?",
    answers: [
      { text: "Strobing", correct: false },
      { text: "Contouring", correct: true },
      { text: "Baking", correct: false },
      { text: "Color blocking", correct: false }
    ]
  },
  {
    question: "Which ingredient helps prevent foundation oxidation?",
    answers: [
      { text: "Antioxidants", correct: true },
      { text: "Talc", correct: false },
      { text: "Petrolatum", correct: false },
      { text: "Kaolin clay", correct: false }
    ]
  },
  {
    question: "Which red lipstick is linked to Marilyn Monroe?",
    answers: [
      { text: "MAC Ruby Woo", correct: false },
      { text: "Chanel Pirate", correct: false },
      { text: "Revlon Fire & Ice", correct: true },
      { text: "Dior 999", correct: false }
    ]
  },
  {
    question: "What does 'baking' mean in makeup?",
    answers: [
      { text: "Heat setting", correct: false },
      { text: "Letting powder absorb oils", correct: true },
      { text: "Mixing cream & powder", correct: false },
      { text: "Extra foundation coverage", correct: false }
    ]
  },
  {
    question: "Which pigment creates black eyeliner?",
    answers: [
      { text: "Iron oxides", correct: true },
      { text: "Titanium dioxide", correct: false },
      { text: "Ultramarines", correct: false },
      { text: "Mica", correct: false }
    ]
  },
  {
    question: "Which product rose in popularity during the 1920s?",
    answers: [
      { text: "False eyelashes", correct: true },
      { text: "Bronzer", correct: false },
      { text: "Contour sticks", correct: false },
      { text: "Lip oils", correct: false }
    ]
  },
  {
  question: "Which ingredient is mainly responsible for the matte finish in many foundations?",
  answers: [
    { text: "Talc", correct: true },
    { text: "Hyaluronic acid", correct: false },
    { text: "Squalane", correct: false },
    { text: "Glycerin", correct: false }
  ]
}
];



const questionElement = document.getElementById("question");
const nextButton = document.getElementById("next");
const answerButton = document.getElementById("answerContainer");


let currentQuestionIndex = 0;//Tracks which question we’re on
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;//Reset question number and score
    score = 0;
    nextButton.innerHTML = "next";// reset button text
    showQuestion();
}

function showQuestion(){
    resetState();//remove old answers and hide the next button

    let currentQuestion = questions[currentQuestionIndex] // questions[0]
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." +currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("answer")
        answerButton.appendChild(button);//from createElement button
        if(answer.correct){//true or false can be
            button.dataset.correct = answer.correct;//answer.correct is a boolean
            //store as data-correct="true"
        }
        button.addEventListener("click", selectAnswer)
    })

}

function resetState(){
    nextButton.style.display = "none";
    while(answerButton.firstChild){//While there is at least one answer button inside
        answerButton.removeChild(answerButton.firstChild)
    }
}

function selectAnswer(e){//when an answer button is clicked
    const selectBtn = e.target; //e.target = the button you clicked
    const isCorrect = selectBtn.dataset.correct ==="true"; //it is a STRING, not a boolean
    if(isCorrect){
        selectBtn.classList.add("correct");
        score++;
    }
    else{
        selectBtn.classList.add("incorrect");
    }
    
//No matter what the user clicks, The code automatically finds the correct answer,And shows it in green
    Array.from(answerButton.children).forEach(button =>{//Array.from() → turns them into an array
        if(button.dataset.correct === "true"){
            button.classList.add("correct");

        }
        button.disabled = true;
    });
    nextButton.style.display = "block"
}

function showScore(){
    resetState();//remove the div of questionContainer
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play again";
    nextButton.style.display ="block"
}


function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz()
    }
})


startQuiz()