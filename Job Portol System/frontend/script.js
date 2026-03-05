// REGISTER
const registerForm=document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

fetch("http://localhost:8080/register",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name:document.getElementById("name").value,
email:document.getElementById("email").value,
password:document.getElementById("password").value
})

})

.then(res=>res.text())
.then(data=>{
alert(data);
window.location="login.html";
})

.catch(err=>console.log(err));

});
}


// LOGIN
const loginForm=document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

fetch("http://localhost:8080/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email:document.getElementById("loginEmail").value,
password:document.getElementById("loginPassword").value

})

})

.then(res=>res.text())
.then(data=>{

alert(data);

window.location="jobs.html";

})

.catch(err=>console.log(err));

});
}


// LOAD JOBS
const jobList=document.getElementById("jobList");

if(jobList){

fetch("http://localhost:8080/jobs")

.then(res=>res.json())

.then(data=>{

let output="";

data.forEach(job=>{

output+=`
<div class="job">

<h3>${job.title}</h3>

<p>${job.company}</p>

<p>${job.location}</p>

<button onclick="applyJob(${job.id})">Apply</button>

</div>
`;

});

jobList.innerHTML=output;

});

}


// APPLY JOB
function applyJob(id){

fetch("http://localhost:8080/apply/"+id,{

method:"POST"

})

.then(res=>res.text())

.then(data=>alert(data))

.catch(err=>console.log(err));

}