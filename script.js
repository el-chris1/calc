//what the user is currently typing (as text)
let typedNumberText = ''

// the number we store for calculation
let storedNumber = null

let currentOperator = ''

//used only for dislaying the history line
let historyParts = []

//--------------------
//HELPER FUNCTION
//--------------------

function setStatus(message){
    document.getElementById('statusLine').textContent = message
}

function showSymbol (op) {
if (op === '*') return '*'
if (op === '/') return '/'
if (op === '-') return '-'
return op
}

function updateScreen(){
    const display = document.getElementById('displayLine')
    const history = document.getElementById('historyLine')
    const status = document.getElementById('statusLine')
 display.textContent = typedNumberText
}



function pressNumber(digit){
setStatus('')

    if (typedNumberText === '0'){
        typedNumberText = digit
    }
     else {
    typedNumberText = typedNumberText + digit
} 


updateScreen()
}


function pressOperator(operator) {


setStatus("")

    if (typedNumberText === '' && storedNumber === null){
        setStatus("type a number first")
   
}

if (storedNumber === null){
    storedNumber = Number (typedNumberText)
    currentOperator = operator
    historyParts = [string(storedNumber), currentOperator]
    typedNumberText = ''
    updateScreen()
    
    }
}


