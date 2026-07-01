<h2>Login</h2>

<input type="text" id="username" placeholder="Username"><br><br>
<input type="password" id="password" placeholder="Password"><br><br>

<button onclick="login()">Login</button>

<script>

function login(){

let username = document.getElementById("username").value;
let password = document.getElementById("password").value;

fetch("http://localhost:8080/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
username:username,
password:password
})
})
.then(res=>res.json())
.then(data=>{

if(data.role=="ADMIN"){
window.location="admin.html";
}

else if(data.role=="USER"){
window.location="index.html";
}

else{
alert("Invalid Login");
}

});

}

</script>