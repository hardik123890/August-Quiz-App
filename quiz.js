const quizQuestions = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin", "Madrid"],
        answer: "Paris"
    },
    {
        question: "What language run in a web browser?",
        options: ["Python", "Java", "JavaScript", "C++"],
        answer: "JavaScript"
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Saturn", "Jupiter", "Mars"],
        answer: "Jupiter"
    },
    {
        question: "What is the smallest country in the world?",
        options: ["Vatican City", "Monaco", "Nauru", "Tuvalu"],
        answer: "Vatican City"
    },
    {
        question: "Which language not used in frontend?",
        options: ["TypeScript", "Redux", "JavaScript", "C++"],
        answer:"C++"
    }
]


const question = document.getElementById('question')
const options = document.getElementById('options')
const nextButton = document.getElementById('next-btn')
const result = document.getElementById('result')
const score = document.getElementById('score')
const restartButton = document.getElementById('restart-btn')

// console(result)

let currentQuestion = 0
let quizScore = 0
let selectedAnswer = false

// console.log(quizQuestions[currentQuestion].question )
// let q = quizQuestions[currentQuestion].question 
// question.innerText = q

// nextButton.addEventListener('click',()=>{
//     currentQuestion++
//     let q = quizQuestions[currentQuestion].question 
//     question.innerText = q

// })

//30-07

function displayQuestion(){
    let displayingQuestion = quizQuestions[currentQuestion]
    question.innerText = displayingQuestion.question
    options.innerText = ''
    displayingQuestion.options.map((singleOption)=>{
        const li = document.createElement('li')
        li.innerText = singleOption
        li.addEventListener('click',()=>AfterClick(li,singleOption))
        options.appendChild(li)
    })
}

function AfterClick(list, optionClicked){
    selectedAnswer = false
    let AllSelectedOptions = options.querySelectorAll('li')
    AllSelectedOptions.forEach((optionList)=>{
        optionList.classList.remove('selected')
    })
    list.className = 'selected'
    if(optionClicked === quizQuestions[currentQuestion].answer){
       selectedAnswer = true
}
}

nextButton.addEventListener('click',()=>{
        const selected = options.querySelector('li.selected')
        if(!selected){
            alert('Please select an option')
            return
        }

        if(selectedAnswer==true){
            quizScore++
        }

        currentQuestion++
        if(currentQuestion<quizQuestions.length){
            displayQuestion()
        }else{
            showResult()
        }
        

})

    function showResult(){
        document.getElementById('question-box').classList.add('hide')
        nextButton.classList.add('hide')
        result.classList.remove('hide')
        score.innerText = `Your Score${quizScore}/${quizQuestions.length}`
}

restartButton.addEventListener('click', () => {
    currentQuestion = 0
    quizScore = 0
    result.classList.add('hide')             // hide result box
    document.getElementById('question-box').classList.remove('hide') 
    nextButton.classList.remove('hide')      // show next button again
    displayQuestion()                        // load first question
})

    displayQuestion()




