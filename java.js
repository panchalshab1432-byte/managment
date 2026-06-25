let students = JSON.parse(localStorage.getItem("students")) || [];
let editRoll = null;

function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

if(user==="Paras Panchal" && pass==="10102007"){

document.getElementById("loginPage").style.display="none";
document.getElementById("system").style.display="block";

displayStudents();
updateDashboard();

}else{

document.getElementById("loginMsg").innerText="Invalid Login";

}

}

function saveData(){

localStorage.setItem("students",JSON.stringify(students));

}

function addStudent(){

let name=document.getElementById("name").value.trim();
let father=document.getElementById("father").value.trim();
let roll=document.getElementById("roll").value.trim();
let ppp=document.getElementById("ppp").value.trim();
let email=document.getElementById("email").value.trim();
let contact=document.getElementById("contact").value.trim();
let goal=document.getElementById("goal").value.trim();
let branch=document.getElementById("branch").value;
let year=document.getElementById("year").value;
let photoInput=document.getElementById("photo");

let gmailPattern=/^[a-zA-Z0-9._%+-]+@gmail\.com$/;
let pppPattern=/^[A-Za-z0-9]{8}$/;

if(!gmailPattern.test(email)){
alert("Enter valid Gmail");
return;
}

if(!pppPattern.test(ppp)){
alert("PPP ID must be 8 characters");
return;
}

let reader=new FileReader();

reader.onload=function(e){

let photo=e.target.result;

let student={name,father,roll,ppp,email,contact,goal,branch,year,photo};

if(editRoll){
students=students.map(s=>s.roll===editRoll?student:s);
editRoll=null;
}else{
students.push(student);
}

saveData();
displayStudents();
updateDashboard();
clearForm();

};

if(photoInput.files[0]){
reader.readAsDataURL(photoInput.files[0]);
}else{
reader.onload({target:{result:""}});
}

}

function displayStudents(){

let container=document.getElementById("records");
container.innerHTML="";

let branches=[...new Set(students.map(s=>s.branch))];

branches.forEach(branch=>{

container.innerHTML+=`<div class="branchTitle">${branch}</div>`;

let years=[...new Set(students.filter(s=>s.branch===branch).map(s=>s.year))];

years.forEach(year=>{

container.innerHTML+=`<div class="yearTitle">${year}</div>`;

students
.filter(s=>s.branch===branch && s.year===year)
.forEach(createCard);

});

});

}

function createCard(s){

let div=document.createElement("div");

div.className="studentCard";

div.innerHTML=`

${s.photo?`<img src="${s.photo}">`:""}

<div>

<b>Name:</b> ${s.name}<br>
<b>Father:</b> ${s.father}<br>
<b>Roll:</b> ${s.roll}<br>
<b>PPP:</b> ${s.ppp}<br>
<b>Gmail:</b> ${s.email}<br>
<b>Contact:</b> ${s.contact}<br>
<b>Goal:</b> ${s.goal}<br>
<b>Branch:</b> ${s.branch}<br>
<b>Year:</b> ${s.year}

</div>

<div>

<button onclick="editStudent('${s.roll}')">Edit</button>
<button onclick="deleteStudent('${s.roll}')">Delete</button>
<button onclick="showID('${s.roll}')">ID Card</button>

</div>

`;

document.getElementById("records").appendChild(div);

}

function searchStudent(){

let text=document.getElementById("searchInput").value.toLowerCase();
let branch=document.getElementById("searchBranch").value;
let year=document.getElementById("searchYear").value;

document.getElementById("records").innerHTML="";

students
.filter(s=>

(s.name.toLowerCase().includes(text) || s.roll.toLowerCase().includes(text)) &&
(branch==="" || s.branch===branch) &&
(year==="" || s.year===year)

)
.forEach(createCard);

}

function editStudent(roll){

let s=students.find(st=>st.roll===roll);

document.getElementById("name").value=s.name;
document.getElementById("father").value=s.father;
document.getElementById("roll").value=s.roll;
document.getElementById("ppp").value=s.ppp;
document.getElementById("email").value=s.email;
document.getElementById("contact").value=s.contact;
document.getElementById("goal").value=s.goal;
document.getElementById("branch").value=s.branch;
document.getElementById("year").value=s.year;

editRoll=roll;

}

function deleteStudent(roll){

students=students.filter(s=>s.roll!==roll);

saveData();
displayStudents();
updateDashboard();

}

function updateDashboard(){

let branches=["Computer","Mechanical","Civil","Electrical","Chemical","IC"];

let box=document.getElementById("dashboard");

box.innerHTML="";

branches.forEach(b=>{

let count=students.filter(s=>s.branch===b).length;

box.innerHTML+=`<div class="stat">${b}<br>${count} Students</div>`;

});

}

function clearForm(){

document.getElementById("name").value="";
document.getElementById("father").value="";
document.getElementById("roll").value="";
document.getElementById("ppp").value="";
document.getElementById("email").value="";
document.getElementById("contact").value="";
document.getElementById("goal").value="";
document.getElementById("photo").value="";

}

/* EXPORT EXCEL */

function exportExcel(){

let data=[["Name","Father","Roll","PPP","Email","Contact","Goal","Branch","Year"]];

students.forEach(s=>{
data.push([s.name,s.father,s.roll,s.ppp,s.email,s.contact,s.goal,s.branch,s.year]);
});

let csv=data.map(r=>r.join(",")).join("\n");

let blob=new Blob([csv],{type:"text/csv"});

let link=document.createElement("a");

link.href=URL.createObjectURL(blob);
link.download="students.csv";

link.click();

}

/* EXPORT PDF */

function exportPDF(){

const { jsPDF } = window.jspdf;

let doc=new jsPDF();

let y=10;

doc.text("G.B.N POLYTECHNIC NILOKHERI - Student List",10,y);

y+=10;

students.forEach((s,i)=>{

let line=`${i+1}. ${s.name} | ${s.roll} | ${s.branch} | ${s.year} | ${s.email}`;

doc.text(line,10,y);

y+=10;

});

doc.save("students.pdf");

}

function showID(roll){

let s=students.find(st=>st.roll===roll);

let w=window.open();

w.document.write(`

<h2 style="text-align:center">G.B.N POLYTECHNIC NILOKHERI</h2>

<div style="text-align:center">

<img src="${s.photo}" width="120"><br><br>

Name: ${s.name}<br>
Father: ${s.father}<br>
Roll: ${s.roll}<br>
PPP ID: ${s.ppp}<br>
Goal: ${s.goal}<br>
Branch: ${s.branch}<br>
Year: ${s.year}<br>
Gmail: ${s.email}

</div>

`);

}