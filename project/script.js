// Show today's date
let today = new Date();

document.getElementById("date").innerHTML =
"Today's Date : " + today.toDateString();


// Assignment Count

let assignments =
JSON.parse(localStorage.getItem("assignments")) || [];

document.getElementById("assignmentCount").innerHTML =
assignments.length;


// Attendance Percentage

let attendance =
JSON.parse(localStorage.getItem("attendance")) || [];

let present = 0;

attendance.forEach(item => {

    if(item.status=="Present"){

        present++;

    }

});

let percent = 0;

if(attendance.length>0){

    percent=((present/attendance.length)*100).toFixed(2);

}

document.getElementById("attendancePercent").innerHTML =
percent+"%";


// Expense Total

let expenses =
JSON.parse(localStorage.getItem("expenses")) || [];

let total = 0;

expenses.forEach(item=>{

    total += Number(item.amount);

});

document.getElementById("expenseTotal").innerHTML =
"₹"+total;


// Notes Count

let notes =
JSON.parse(localStorage.getItem("notes")) || [];

document.getElementById("noteCount").innerHTML =
notes.length;