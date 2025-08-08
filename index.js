let count = 0
let countEl = document.getElementById("count")
let resultEl = document.getElementById("result")

function add(){
    count++
    countEl.textContent = count
}

function subtract(){
    count--
    if (count<0){
        count = 0
    }
    countEl.textContent = count
}

function save(){
    resultEl.textContent += count + " - "
}

function reset(){
    count = 0
    countEl.textContent = count
}

