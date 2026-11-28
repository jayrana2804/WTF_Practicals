

// Variables
var bank = "Secure Bank";

let count = 0;

const code = 101;


// 1. Loan Eligibility using if-else

function checkLoan() {

    let income = Number(document.getElementById("income").value);

    if (income >= 25000) {
        document.getElementById("result").innerHTML =
        "You are eligible for loan.";
    }
    else {
        document.getElementById("result").innerHTML =
        "You are not eligible for loan.";
    }
}


// 2. Simple Interest using function

function calculateInterest() {

    let p = Number(document.getElementById("amount").value);
    let r = Number(document.getElementById("rate").value);
    let t = Number(document.getElementById("time").value);

    let si = (p * r * t) / 100;

    document.getElementById("interestResult").innerHTML =
    "Simple Interest = " + si;
}

// 3. EMI Estimation

function calculateEMI() {

    let p = Number(document.getElementById("loanAmount").value);

    let r = Number(document.getElementById("emiRate").value);

    let t = Number(document.getElementById("emiTime").value);

    let result = document.getElementById("emiResult");

    if (p > 0 && r >= 0 && t > 0) {

        let monthlyRate = r / 12 / 100;

        let months = t * 12;

        let emi;

        if (monthlyRate == 0) {
            emi = p / months;
        }
        else {
            emi = p * monthlyRate *
            Math.pow(1 + monthlyRate, months) /
            (Math.pow(1 + monthlyRate, months) - 1);
        }

        result.innerHTML = "Monthly EMI = ₹" + emi.toFixed(2);

    }
    else {
        result.innerHTML = "Enter valid values.";
    }
}



// 4. Account Summary using switch

function accountSummary() {

    let name = document.getElementById("name").value;
    let type = document.getElementById("account").value;

    let rate;

    switch(type) {

        case "Savings":
            rate = 4;
            break;

        case "Current":
            rate = 0;
            break;

        case "Fixed":
            rate = 6;
            break;

    }

    let result = "Welcome " + name +
                 "<br>Account: " + type +
                 "<br>Interest Rate: " + rate + "%";

    document.getElementById("summary").innerHTML = result;

    count++;
}


// 4. FOR LOOP

for(let i = 1; i <= 3; i++) {
    console.log("Year " + i);
}


// 5. WHILE LOOP

let i = 1;

while(i <= 3) {
    console.log("Month " + i);
    i++;
}


// 6. DO-WHILE LOOP

let j = 1;

do {
    console.log("Transaction " + j);
    j++;
}
while(j <= 3);

