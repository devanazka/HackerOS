let persen = 0;

let bar = document.getElementById("bar");
let text = document.getElementById("percent");

let timer = setInterval(function () {

    persen++;

    if(bar) bar.style.width = persen + "%";
    if(text) text.innerHTML = persen + "%";

    if (persen >= 100) {

        clearInterval(timer);

        let status = document.getElementById("status");
        if(status) status.innerHTML = "System Ready";


        setTimeout(function () {

            document.getElementById("app").innerHTML = `

            <div class="login">

                <h1>LOGIN</h1>

                <input id="user" placeholder="Username">

                <input id="pass" type="password" placeholder="Password">

                <button onclick="login()">LOGIN</button>

                <p id="error"></p>

            </div>

            `;

        },500);

    }

},20);



// ================= LOGIN =================

function login(){

let username = document.getElementById("user").value;
let password = document.getElementById("pass").value;


if(username=="devan" && password=="24032010"){


document.getElementById("app").innerHTML=`

<div class="desktop">

<h1>HackerOS Desktop</h1>

<h2 id="jam"></h2>

<button onclick="terminal()">
Open Terminal
</button>

</div>

`;


jam();

setInterval(jam,1000);


}else{


document.getElementById("error").innerHTML=
"Username atau Password Salah!";


}

}




// ================= JAM =================

function jam(){

let waktu = new Date();


let h = String(waktu.getHours()).padStart(2,"0");
let m = String(waktu.getMinutes()).padStart(2,"0");
let s = String(waktu.getSeconds()).padStart(2,"0");


let jam = document.getElementById("jam");


if(jam){

jam.innerHTML =
h+":"+m+":"+s;

}


}





// ================= TERMINAL V2 =================

let currentFolder = "~";

let files = {
    "~": {
        folders:["Documents","Games","System"],
        files:["readme.txt","password.txt"]
    },

    "Documents":{
        folders:["Project"],
        files:["tugas.html","catatan.txt"]
    },

    "Games":{
        folders:[],
        files:["game.exe"]
    },

    "System":{
        folders:[],
        files:["kernel.sys"]
    },

    "Project":{
        folders:[],
        files:["index.html","style.css"]
    }
};



function terminal(){


document.getElementById("app").innerHTML=`

<div class="terminal">

<h2>HackerOS Terminal v2</h2>

<div id="output">

HackerOS Terminal<br>
Ketik <b>help</b> untuk bantuan.<br><br>

</div>


<input 
id="command"
placeholder="root@devan:~$"
onkeydown="cekCommand(event)"
autofocus>


</div>

`;

}




function cekCommand(event){


if(event.key==="Enter"){


let input =
document.getElementById("command");


let cmd =
input.value.trim();


let args =
cmd.split(" ");


let output =
document.getElementById("output");



// HELP

if(args[0]=="help"){


output.innerHTML+=`

<br>
Commands:<br>
----------------<br>
ls - lihat file<br>
cd - masuk folder<br>
mkdir - buat folder<br>
echo - tulis teks<br>
whoami - user aktif<br>
neofetch - info sistem<br>
clear - bersihkan<br>
shutdown - matikan<br><br>

`;

}



// LS

else if(args[0]=="ls"){


let data = files[currentFolder];


output.innerHTML+=`

<br>
Folder : ${currentFolder}<br>

`;



data.folders.forEach(f=>{

output.innerHTML+=
"📁 "+f+"<br>";

});


data.files.forEach(f=>{

output.innerHTML+=
"📄 "+f+"<br>";

});


output.innerHTML+="<br>";

}



// CD

else if(args[0]=="cd"){


if(files[args[1]]){


currentFolder=args[1];


output.innerHTML+=`

<br>
Masuk folder ${currentFolder}<br><br>

`;


}

else{


output.innerHTML+=`

<br>
Folder tidak ditemukan<br><br>

`;

}


}




// MKDIR

else if(args[0]=="mkdir"){


let nama=args[1];


if(nama){


files[currentFolder].folders.push(nama);


files[nama]={
folders:[],
files:[]
};


output.innerHTML+=`

<br>
Folder ${nama} dibuat<br><br>

`;

}

}




// ECHO

else if(args[0]=="echo"){


output.innerHTML+=`

<br>
${cmd.substring(5)}
<br><br>

`;

}



// WHOAMI

else if(args[0]=="whoami"){


output.innerHTML+=`

<br>
devan<br><br>

`;

}



// NEOFETCH

else if(args[0]=="neofetch"){


output.innerHTML+=`

<br>

████████ HackerOS<br>
OS : HackerOS v2<br>
Kernel : DevKernel 1.0<br>
User : devan<br>
Shell : HackerShell<br>
Status : Online<br><br>

`;

}




// CLEAR

else if(args[0]=="clear"){


output.innerHTML="";


}




// SHUTDOWN

else if(args[0]=="shutdown"){


document.body.innerHTML=`

<div class="shutdown">

SYSTEM OFFLINE...

</div>

`;

}



else{


output.innerHTML+=`

<br>
Command tidak dikenal: ${cmd}<br><br>

`;

}



input.value="";


let terminal =
document.querySelector(".terminal");


terminal.scrollTop=
terminal.scrollHeight;


}


}
// ================= MATRIX EFFECT =================

let canvas = document.getElementById("matrix");

if(canvas){

let ctx = canvas.getContext("2d");


canvas.height = window.innerHeight;
canvas.width = window.innerWidth;


let text="01HACKEROS";
let fontSize=16;

let columns =
canvas.width/fontSize;


let drops=[];


for(let i=0;i<columns;i++){

drops[i]=1;

}



function drawMatrix(){


ctx.fillStyle="rgba(0,0,0,0.05)";
ctx.fillRect(0,0,canvas.width,canvas.height);


ctx.fillStyle="#00ff00";
ctx.font =
fontSize+"px monospace";


for(let i=0;i<drops.length;i++){


let char =
text[Math.floor(Math.random()*text.length)];


ctx.fillText(
char,
i*fontSize,
drops[i]*fontSize
);



if(drops[i]*fontSize > canvas.height 
&& Math.random()>0.975){

drops[i]=0;

}


drops[i]++;

}


}


setInterval(drawMatrix,50);

}