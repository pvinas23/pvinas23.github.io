let message = "Welcome to PABLO OS v0.1**I am a Mathematics student at UCM specializing in computation who combines a solid foundation in logic and analytical problem-solving with a growing expertise in programming and data science.";
let timer = 20;
let pos = 0;

function typewriter(){
    if (pos < message.length){
        let character = message.charAt(pos);
        if (character == '*'){
            document.getElementById("texto-consola").innerHTML += '<br>';
        }
        else {
            document.getElementById("texto-consola").innerHTML += character;
        };
    }
    pos++;
    setTimeout(typewriter, timer)
};
window.onload = function(){
    typewriter();
};

function toggleMenu() {
    let menu = document.querySelector('.sidebar');
    menu.classList.toggle('active');
}
