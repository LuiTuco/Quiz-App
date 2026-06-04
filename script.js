const questions = [
    {
        topic: 'food',
        question: 'What is the most popular energy drink?',
        possibleAnswers: ["ghost", "monster", "redbull"],
        correctAnswer: 'redbull',
    },

    {
        topic: 'sport',
        question: 'What sport does Arsenal play in?',
        possibleAnswers: ["Soccer", "Basketball", "Esports"],
        correctAnswer: 'Soccer',
    },

    {
        topic: 'video games',
        question: 'Who is the main character in Halo games?',
        possibleAnswers: ["Master Chief", "Cortana", "Arbiter"],
        correctAnswer: 'Master Chief',
    },

    {
        topic: 'video games',
        question: 'Most played game 2025',
        possibleAnswers: ["Call of duty", "Roblox", "Minecraft", "Fortnite"],
        correctAnswer: 'Roblox',
    },

    {
        topic: 'video games',
        question: 'Game of the year 2025?',
        possibleAnswers: ["Expedition 33", "Hades II", "Death Stranding 2", "Donkey Kong Bananza"],
        correctAnswer: 'Expedition 33',
    },

    {
        topic: 'Sports',
        question: 'Who won the Premier League 25-26 Season',
        possibleAnswers: ["Chelsea", "Manchester City", "Arsenal", "Liverpool"],
        correctAnswer: 'Arsenal',
    },


];

const quizProgress = document.getElementById("quizProgress");
const questionContainer = document.getElementById("questionContainer");
const answerContainer = document.getElementById("answerContainer");

let currentQuestionIndex = 0;

function handleQuestion(index) {
    quizProgress.innerHTML = "";
    questions.forEach(question => {
        quizProgress.innerHTML += "<span></span>"
    });

    let spans = document.querySelectorAll('span');
    for (let i = 0; i <= index; i++) {
        spans[i].classList.add("seen")
    }

    questionContainer.innerHTML = `<p>${questions[index].topic}</p>
    <p>${questions[index].question}</p>`;

    answerContainer.innerHTML = "";

    questions[index].possibleAnswers.forEach((answer) => {
        answerContainer.innerHTML += `<button>${answer}</button>`;
    });

    let answers = document.querySelectorAll('button');
    answers.forEach((answer) => {
        answer.addEventListener("click", (e) => {
            if (e.target.textContent === questions[index].correctAnswer) {
                alert("Correct!");
            } else {
                alert("Wrong :(");
            }

            if (currentQuestionIndex === questions.length - 1) {
                currentQuestionIndex = 0;
            } else {
                currentQuestionIndex++;
            }
            handleQuestion(currentQuestionIndex);
        })


    })
}

handleQuestion(currentQuestionIndex);