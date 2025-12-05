let ques_generation = document.querySelector('.question')
let ans_buttons = document.querySelectorAll('.answer')
let container_main = document.querySelector('.main')
let container_start = document.querySelector('.start')
let container_start_h3 = container_start.querySelector('h3')
let start_btn = document.querySelector('.start-btn')

let cookie = false
let cookies = document.cookie.split('; ')
for(let i = 0; i < cookies.length; i += 1) {
    if(cookies[i].split('=')[0] == 'numbers_highest_score') {
        cookie = cookies[i].split('=')[1]
        break
    }
}

let signs = ['+', '-', '*', '/']

function randint(min, max) {
    return Math.round(Math.random() * (max - min) + min)
}

function getRandomSign() {
    return signs[randint(0, signs.length - 1)]
}

function shuffle(array) {
    for(let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]
    }
    return array
}

if(cookie) {
    let data = cookie.split('/')
    container_start_h3.innerHTML = `<h3>Минулого разу ви дали ${data[1]} правильних відповідей із ${data[0]}.
    <br>Точність: ${Math.round(data[1] * 100 / data[0])}%</br></h3>`
}

class Question {
    constructor() {
        let a = randint(1, 30)
        let b = randint(1, 45)
        let sign = getRandomSign()
        this.question = `${a} ${sign} ${b}`
        if(sign == '+') {
            this.correct = a + b
        }
        else if(sign == '-') {
            this.correct = a - b
        }
        else if(sign == '*') {
            this.correct = a * b
        }
        else if(sign == '/') {
            this.correct = Math.floor(a / b)
        }
        this.answer = [
            this.correct,
            randint(this.correct + 1, this.correct + 10),
            randint(this.correct - 10, this.correct - 1),
            randint(this.correct + 1, this.correct + 8),
            randint(this.correct - 8, this.correct - 1)
        ]
        shuffle(this.answer)
    }

    display() {
        ques_generation.innerHTML = this.question
        for(let i = 0; i < this.answer.length; i += 1) {
            ans_buttons[i].innerHTML = this.answer[i]
        }
    }
}

start_btn.addEventListener('click', function() {
    container_main.style.display = 'flex'
    container_start.style.display = 'none'
    current_question = new Question()
    current_question.display()
    correct_answers = 0
    total_answers_given = 0
    setTimeout(function() {
        let new_cookie = `numbers_highest_score=${total_answers_given} / ${correct_answers}; max-age=8944934983`
        document.cookie = new_cookie
        container_main.style.display = 'none'
        container_start.style.display = 'flex'
        container_start_h3.innerHTML = `Ви дали: ${correct_answers} правильних відповідей із ${total_answers_given}.
        <br>Точність: ${Math.round(correct_answers * 100 / total_answers_given)}%`
    }, 10000)
})

let current_question = new Question()
current_question.display()
for(let i = 0; i < ans_buttons.length; i += 1) {
    ans_buttons[i].addEventListener('click', function() {
        if(ans_buttons[i].innerHTML == current_question.correct) {
            correct_answers++
            ans_buttons[i].style.background = '#00ff00'
        }
        else {
            ans_buttons[i].style.background = '#ff0000'
        }
        anime({
            targets: ans_buttons[i],
            duration: 500,
            delay: 100,
            easing: 'linear',
            complete: function() {
                ans_buttons[i].style.background = ''
            }
        })
        total_answers_given += 1
        current_question = new Question()
        current_question.display()
    })
}