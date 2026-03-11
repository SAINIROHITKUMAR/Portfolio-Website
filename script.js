let text = "Python Developer | Data Analyst | AI Enthusiast";

let i = 0;

function typing(){

if(i < text.length){

document.querySelector(".typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,100);

}

}

typing();

function toggleDark(){

document.body.classList.toggle("dark");

}

particlesJS("particles-js",{

particles:{

number:{value:60},
size:{value:3},
move:{speed:2}

}

});