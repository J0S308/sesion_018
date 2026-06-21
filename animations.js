const animated=document.querySelector(".main");
setInterval(moveUp,1);
async function moveUp(){
    animated.style="transition: all 0.5s;transform: scale(1.25);opacity: 100;";
}