let notes =
JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

function addNote(){

let title =
document.getElementById("title").value;

let note =
document.getElementById("note").value;

if(title=="" || note==""){

alert("Please fill all fields");

return;

}

notes.push({

title:title,

note:note

});

localStorage.setItem(

"notes",

JSON.stringify(notes)

);

document.getElementById("title").value="";
document.getElementById("note").value="";

displayNotes();

}

function displayNotes(){

let list =
document.getElementById("noteList");

list.innerHTML="";

notes.forEach((item,index)=>{

list.innerHTML+=`

<div class="card">

<h3>${item.title}</h3>

<p>${item.note}</p>

<button onclick="deleteNote(${index})">

Delete

</button>

</div>

<br>

`;

});

}

function deleteNote(index){

notes.splice(index,1);

localStorage.setItem(

"notes",

JSON.stringify(notes)

);

displayNotes();

}

function searchNotes(){

let search =
document.getElementById("search").value.toLowerCase();

let cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

if(card.innerText.toLowerCase().includes(search)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

}