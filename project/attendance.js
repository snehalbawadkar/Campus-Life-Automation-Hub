let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

displayAttendance();

function addAttendance() {

    let subject = document.getElementById("subject").value;
    let status = document.getElementById("status").value;

    if (subject == "") {
        alert("Enter Subject Name");
        return;
    }

    attendance.push({
        subject: subject,
        status: status
    });

    localStorage.setItem("attendance", JSON.stringify(attendance));

    document.getElementById("subject").value = "";

    displayAttendance();

}

function displayAttendance() {

    let list = document.getElementById("attendanceList");

    list.innerHTML = "";

    let present = 0;

    attendance.forEach((item, index) => {

        if (item.status == "Present") {
            present++;
        }

        list.innerHTML += `
        <div class="card">

        <h3>${item.subject}</h3>

        <p>Status : ${item.status}</p>

        <button onclick="deleteAttendance(${index})">
        Delete
        </button>

        </div><br>
        `;
    });

    let percentage = 0;

    if (attendance.length > 0) {

        percentage = ((present / attendance.length) * 100).toFixed(2);

    }

    document.getElementById("percentage").innerHTML =
        "Attendance : " + percentage + " %";

    if (percentage < 75 && attendance.length > 0) {

        document.getElementById("percentage").innerHTML +=
            "<br><span style='color:red'>Warning! Attendance below 75%</span>";

    }

}

function deleteAttendance(index) {

    attendance.splice(index, 1);

    localStorage.setItem("attendance", JSON.stringify(attendance));

    displayAttendance();

}
