console.log("hellloooo")

document.addEventListener('DOMContentLoaded', function () {
    let quizData = null;
    fetch('quiz-data.json')
        .then(Response => Response.json())
        .then(data => {
            quizData = data;
            // console.log(quizData)
            initSection();
        })
        .catch(error => console.log('Error loading quiz data:', error));

    function initSection() {
        let sections = document.querySelectorAll('.section');
        sections.forEach((section) => {
            section.addEventListener('click', () => {
                let sectionNum = parseInt(section.getAttribute("data-section"));
                startQuiz(sectionNum);
            })
        })
    }

    function startQuiz(index) {
        let currentQuestions = quizData.sections[index].questions;
        let currentIndex = 0;
        let score = 0;
        let answerSelected = false;

        document.getElementById("quiz-container").style.display = "none";
        document.getElementById("question-container").style.display = "block";
        document.getElementById("question-container").innerHTML =`<p id="score">Score: 0</p>
        <div id="question"></div>
        <div id="options"></div>
        <button id="next-button">Next</button>`;

        showQuestions();

        function showQuestions() {
            const question = currentQuestions[currentIndex];
            const questionElement = document.getElementById('question');
            const optionsElement = document.getElementById('options');
            questionElement.textContent = question.question;
            optionsElement.innerHTML = "";

            if(question.questionType === "mcq") {
                question.options.forEach((option) => {
                    const optionElement = document.createElement('div');
                    optionElement.textContent = option;
                    optionElement.addEventListener('click', function() {
                        // console.log("selected", option);
                        if(!answerSelected){
                            answerSelected = true;
                            optionElement.classList.add("selected");
                            checkAns(option, question.answer);
                        }
                    });
                    optionsElement.appendChild(optionElement);
                })
            } else {
                const inputElement = document.createElement('input');
                inputElement.type = question.questionType === 'number' ? 'number' : 'text';
                const submitButton = document.createElement('button');
                submitButton.textContent = 'Submit';
                submitButton.className = 'submit-answer';

                submitButton.onclick = () => {
                    if(!answerSelected){
                        answerSelected = true;
                        checkAns(inputElement.value.toString(), question.answer.toString());
                    }
                };

                optionsElement.appendChild(inputElement);
                optionsElement.appendChild(submitButton);
            }
        }

        function checkAns(selectedAns, correntAns){
            // console.log("checking...", ans);
            const feedbackElement = document.createElement('div');
            feedbackElement.id = 'feedback';
            if(selectedAns === correntAns){
                score++;
                feedbackElement.textContent = 'Correct!';
                feedbackElement.style.color = "green";
            }else{
                feedbackElement.textContent = `Wrong. Correct answer: ${correntAns}!`;
                feedbackElement.style.color = "red";
            }
            const optionsElement = document.getElementById("options");
            optionsElement.appendChild(feedbackElement);
            uppdateScore();
        }

        function uppdateScore(){
            console.log(score);
            document.getElementById("score").textContent =`Score: ${score}`
        }

        document.getElementById("next-button").addEventListener("click", () => {
            if (currentIndex == currentQuestions.length - 1) {
                console.log("Quiz over");
                endQuiz();
            } else {
                answerSelected = false;
                console.log(currentIndex)
                currentIndex++;
                showQuestions();
            }
        })

        function endQuiz(){
            let questionContainer = document.getElementById("question-container");
            let quizContainer = document.getElementById("quiz-container");
            questionContainer.innerHTML = `
                <h1>Quiz Completed!</h1>
                <p>Your final score: ${score}/${currentQuestions.length}</p>
                <button id="home-button">Go To Home</button>
            `;

            document.getElementById("home-button").addEventListener('click', function(){
                quizContainer.style.display = "grid";
                questionContainer.style.display = "none";

            });
        }
    }
});

