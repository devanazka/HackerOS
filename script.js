let persen = 0;

let bar = document.getElementById("bar");
let text = document.getElementById("percent");


let timer = setInterval(function(){

    persen++;

    if(bar) bar.style.width = persen+"%";
    if(text) text.innerHTML = persen+"%";


    if(persen >= 100){

        clearInterval(timer);

        document.getElementById("status").innerHTML="System Ready";


        setTimeout(function(){

            showLogin();

        },500);

    }


},20);




// ================= LOGIN SCREEN =================

function showLogin(){

document.getElementById("app").innerHTML=`

<div class="login">


<h1>LOGIN</h1>


<input id="user" placeholder="Username">


<input 
id="pass"
type="password"
placeholder="Password"
onkeydown="enterLogin(event)"
>


<button onclick="login()">
LOGIN
</button>


<p id="error"></p>


</div>

`;

}



// ENTER LOGIN

function enterLogin(event){

if(event.key==="Enter"){

login();

}

}





// LOGIN

function login(){


let username =
document.getElementById("user").value;


let password =
document.getElementById("pass").value;



if(username=="devan" && password=="24032010"){


desktop();


}

else{


document.getElementById("error").innerHTML=
"Username atau Password Salah!";


}


}





// ================= DESKTOP =================


function desktop(){


document.getElementById("app").innerHTML=`

<div class="desktop">


<div class="icons">


<div class="icon" onclick="terminal()">

🖥️
<br>
Terminal

</div>



<div class="icon" onclick="filesApp()">

📁
<br>
Files

</div>




<div class="icon" onclick="settingsApp()">

⚙️
<br>
Settings

</div>




<div class="icon" onclick="aboutApp()">

💻
<br>
About

</div>


</div>


<h2 id="jam"></h2>

<div class="taskbar">

<button onclick="startMenu()">
🟢 Start
</button>


<div id="taskTime"></div>

</div>


<div class="navbar">

<button onclick="desktop()">
🏠 Home
</button>


<button onclick="showLogin()">
🔒 Logout
</button>


</div>



</div>

`;


jam();


}






// ================= CLOCK =================


function jam(){

    let waktu = new Date();


    let h = String(waktu.getHours()).padStart(2,"0");
    let m = String(waktu.getMinutes()).padStart(2,"0");
    let s = String(waktu.getSeconds()).padStart(2,"0");


    let waktuSekarang = h + ":" + m + ":" + s;


    let jam = document.getElementById("jam");

    if(jam){

        jam.innerHTML = waktuSekarang;

    }


    let task = document.getElementById("taskTime");

    if(task){

        task.innerHTML = waktuSekarang;

    }

}


let task=document.getElementById("taskTime");

if(task){

task.innerHTML =
h+":"+m+":"+s;

}


setInterval(jam,1000);






// ================= TERMINAL =================


function terminal(){


document.getElementById("app").innerHTML=`

<div class="terminal">


<h2>
HackerOS Terminal
</h2>


<div id="output">

Welcome HackerOS v3<br>
Type help for command<br><br>

</div>



<input 
id="command"
placeholder="root@devan:$"
onkeydown="command(event)"
>


<br><br>


<button onclick="desktop()">
⬅ Back
</button>


</div>

`;

}




function command(event){


if(event.key==="Enter"){


let input =
document.getElementById("command");


let cmd =
input.value;


let output =
document.getElementById("output");



if(cmd=="help"){


output.innerHTML+=`

<br>
help<br>
ls<br>
whoami<br>
date<br>
neofetch<br>
clear<br>
shutdown<br><br>

`;

}



else if(cmd=="ls"){


output.innerHTML+=`

<br>
📁 Documents<br>
📁 Games<br>
📁 System<br>
📄 readme.txt<br><br>

`;

}



else if(cmd=="whoami"){


output.innerHTML+=`

<br>
devan<br><br>

`;

}



else if(cmd=="date"){


output.innerHTML+=`

<br>
${new Date().toLocaleDateString()}<br><br>

`;

}



else if(cmd=="neofetch"){


output.innerHTML+=`

<br>
████ HackerOS<br>
OS : HackerOS v3<br>
Kernel : DevKernel<br>
User : devan<br>
Status : Online<br><br>

`;

}



else if(cmd=="clear"){


output.innerHTML="";


}



else if(cmd=="shutdown"){


document.body.innerHTML=`

<div class="shutdown">

SYSTEM OFFLINE...

</div>

`;

}



else{


output.innerHTML+=`

<br>
Command tidak ditemukan<br><br>

`;

}



input.value="";


}


}






// ================= FILE =================


function filesApp(){


document.getElementById("app").innerHTML=`

<div class="window">


<h2>
📁 File Manager
</h2>


<p>📁 Documents</p>

<p>📁 Games</p>

<p>📁 System</p>



<button onclick="desktop()">
⬅ Back
</button>


</div>

`;

}







// ================= SETTINGS =================


function settingsApp(){


document.getElementById("app").innerHTML=`

<div class="window">


<h2>
⚙ Settings
</h2>


<p>OS : HackerOS v3</p>

<p>User : Devan</p>

<p>Status : Online</p>



<button onclick="desktop()">
⬅ Back
</button>


</div>

`;

}






// ================= ABOUT =================


function aboutApp(){


document.getElementById("app").innerHTML=`

<div class="window">


<h2>
💻 HackerOS
</h2>


<p>
Created by Devan 🚀
</p>


<p>
Mini Operating System Project
</p>



<button onclick="desktop()">
⬅ Back
</button>


</div>

`;

}
function startMenu(){


let menu=document.createElement("div");


menu.className="startmenu";


menu.innerHTML=`

<h2>
HackerOS Menu
</h2>


<button onclick="terminal()">
🖥 Terminal
</button>


<button onclick="filesApp()">
📁 Files
</button>


<button onclick="settingsApp()">
⚙ Settings
</button>


<button onclick="aboutApp()">
💻 About
</button>


<button onclick="shutdown()">
⏻ Shutdown
</button>


`;


document.body.appendChild(menu);


}
