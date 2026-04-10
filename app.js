const loanButton = document.getElementById("loan_btn")
const bankButton = document.getElementById("bank_money_btn")
const workButton = document.getElementById("work_money_btn")
const repayButton = document.getElementById("repay_btn")
const buyButton = document.getElementById("buy_btn")
const drop2Button = document.getElementById("dropdownButton")

let bankMoney = 0
let workMoney = 0
let loan = 0

const displayBank = document.getElementById("bankMoney")
const displayWork = document.getElementById("workMoney")
const displayLoan = document.getElementById("loanMoney")
const priceTag = document.getElementById("laptopPrice")

loanButton.addEventListener("click", loaning)
bankButton.addEventListener("click", banking)
workButton.addEventListener("click", working)
repayButton.addEventListener("click", repaying)
buyButton.addEventListener("click", buyComputer)




// !! ## Functions ## !! //

// If you want to get a loan
function loaning() {
    if (loan > 0) {
        alert("Pay down your loan first.")
    }
    else {
        let userInput = prompt("How much money do you want to loan?")
        if (userInput > bankMoney * 2) {
            alert("Loan must be less than 2x your balance.")
        }
        else if (userInput > 0) {
            document.getElementById("currentLoan").style.display = "block" // Displays loan
            repayButton.style.display ="inline" // Displays Repay button
            loan = userInput
            updateLoan()
        }
    }
}

// Handles transferring money from work account to the bank
function banking() {
    // Removes 10% of the work money if you have a loan
    if (loan > 0) {
        let remainder = workMoney * 0.1
        loan -= remainder
        if (loan < 0) { // Makes sure if you overpay your loan, you get it back
            bankMoney -= loan
        }
        bankMoney = bankMoney + workMoney - remainder
        updateLoan()
    }
    // Simply transfers work money to balance if you have no loan
    else {
        bankMoney = bankMoney + workMoney
    }
    workMoney = 0
    updateCurrencies()
}

// +100 per work
function working() {
    workMoney += 100
    updateCurrencies()
}

function updateCurrencies() {
    displayWork.textContent = workMoney
    displayBank.textContent = bankMoney
}

// Hides if loan is 0, updates loan if not
function updateLoan() {
    if (loan > 0) {
        displayLoan.textContent = loan
    }
    else {
        document.getElementById("currentLoan").style.display = "none"
        repayButton.style.display = "none"
    }
}

// Deducts all workmoney onto loan
function repaying() {
    loan -= workMoney
    if (loan < 0) {
        bankMoney -= loan
    }
    workMoney = 0
    updateCurrencies()
    updateLoan()
}

// Deducts bank money if you can afford the computer
function buyComputer() {
    let price = priceTag.textContent
    let laptopName = drop2Button.textContent

    if (bankMoney >= price) {
        bankMoney -= price
        updateCurrencies()
        alert(`Congratulations, you have bought a ${laptopName}!`)
    }
    else {
        alert(`You don't have enough money to buy a ${laptopName}.`)
    }
}