let expenses = [];
let prefix = [];

// Add Expense
function addExpense() {

    let value = Number(document.getElementById("expenseInput").value);

    if (value <= 0) {
        alert("Please enter a valid expense.");
        return;
    }

    expenses.push(value);

    buildPrefix();

    displayExpenses();

    document.getElementById("expenseInput").value = "";
}

// Build Prefix Sum Array
function buildPrefix() {

    prefix = [];

    if (expenses.length == 0)
        return;

    prefix[0] = expenses[0];

    for (let i = 1; i < expenses.length; i++) {

        prefix[i] = prefix[i - 1] + expenses[i];

    }

}

// Display Expenses
function displayExpenses() {

    let output = "";

    for (let i = 0; i < expenses.length; i++) {

        output +=
        "<div class='card'>" +

        "<h3>Day " + (i + 1) + "</h3>" +

        "<p>Expense : ₹" + expenses[i] + "</p>" +

        "</div><br>";

    }

    document.getElementById("list").innerHTML = output;

}

// Prefix Sum Query
function findTotal() {

    let l = Number(document.getElementById("l").value) - 1;

    let r = Number(document.getElementById("r").value) - 1;

    if (
        l < 0 ||
        r >= expenses.length ||
        l > r
    ) {

        alert("Invalid Day Number");

        return;

    }

    let total;

    if (l == 0) {

        total = prefix[r];

    }

    else {

        total = prefix[r] - prefix[l - 1];

    }

    let result = document.getElementById("output");

    result.className = "result";

    if (total < 500) {

        result.classList.add("green");

        result.innerHTML =
            "<h2>Total Expense : ₹" + total +
            "</h2><h3>🟢 Low Spending</h3>";

    }

    else if (total < 1000) {

        result.classList.add("yellow");

        result.innerHTML =
            "<h2>Total Expense : ₹" + total +
            "</h2><h3>🟡 Medium Spending</h3>";

    }

    else {

        result.classList.add("red");

        result.innerHTML =
            "<h2>Total Expense : ₹" + total +
            "</h2><h3>🔴 High Spending</h3>";

    }

}