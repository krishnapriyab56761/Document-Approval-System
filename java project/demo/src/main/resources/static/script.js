function createDocument(){

let title = document.getElementById("title").value;
let content = document.getElementById("content").value;

fetch("http://localhost:8080/documents",{

method:"POST",
headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
title:title,
content:content
})

})
.then(()=>getDocuments());

}


function getDocuments() {

fetch("http://localhost:8080/documents")
.then(response => response.json())
.then(data => {

let output = "";

data.forEach(doc => {

output += `
<div>
<b>${doc.title}</b><br>
${doc.content}<br>
Status: ${doc.status}<br>
<hr>
</div>
`;

});

document.getElementById("documents").innerHTML = output;

});

}







const API_URL = "http://localhost:8080/documents";

function loadDocuments(){

fetch(API_URL)
.then(res => res.json())
.then(data => {

const table = document.getElementById("tableBody");
table.innerHTML = "";

data.forEach(doc => {

let row = `
<tr>
<td>${doc.id}</td>
<td>${doc.title}</td>
<td>${doc.content}</td>
<td>${doc.status}</td>

</tr>
`;

table.innerHTML += row;

});

});

}
function addDocument(){

const title = document.getElementById("title").value;
const content = document.getElementById("content").value;

fetch(API_URL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
title:title,
content:content
})
})
.then(()=>loadDocuments());

}
function approve(id){

fetch(`http://localhost:8080/documents/${id}/approve`,{
method:"PUT"
})
.then(()=>loadDocuments());

}
function reject(id){

fetch(`http://localhost:8080/documents/${id}/reject`,{
method:"PUT"
})
.then(()=>loadDocuments());

}
loadDocuments();