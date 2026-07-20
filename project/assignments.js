let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

displayAssignments();

function addAssignment() {

    let title = document.getElementById("title").value;
    let date = document.getElementById("date").value;
    let priority = document.getElementById("priority").value;

    if(title == "" || date == ""){
        alert("Please fill all fields");
        return;
    }

    assignments.push({
        title,
        date,
        priority
    });

    localStorage.setItem("assignments", JSON.stringify(assignments));

    displayAssignments();

    document.getElementById("title").value="";
    document.getElementById("date").value="";
}

function displayAssignments(){

    let list=document.getElementById("assignmentList");

    list.innerHTML="";

    assignments.forEach((item,index)=>{

        let today=new Date();
        let due=new Date(item.date);

        let status="Pending";

        if(due<today){
            status="Overdue";
        }

        list.innerHTML+=`

        <div class="card">

        <h3>${item.title}</h3>

        <p>Due : ${item.date}</p>

        <p>Priority : ${item.priority}</p>

        <p>Status : <b>${status}</b></p>

        <button onclick="deleteAssignment(${index})">
        Delete
        </button>

        </div>

        <br>

        `;

    });

}

function deleteAssignment(index){

    assignments.splice(index,1);

    localStorage.setItem("assignments",JSON.stringify(assignments));

    displayAssignments();

}
function searchAssignment(){

let value=document.getElementById("search").value.toLowerCase();

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{

if(card.innerText.toLowerCase().includes(value)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

}