let closebtn=document.getElementById("close");
let openbtn=document.getElementById("open");
let  contDiv=document.querySelector(".contain");
let input=document.getElementById("search");
let btnScroll=document.getElementById("btnScroll");

window.onscroll=function(){
    if(scrollY>400){
        btnScroll.style.display="block";
    }
    else
    {
        btnScroll.style.display="none"
    }
}
btnScroll.onclick=function(){
    scroll(0,0);
    
}


    closebtn.classList.add("hide");
    openbtn.classList.remove("hide");
    contDiv.classList.add("hide");

openbtn.style.left="10px";
document.body.style.height="100vh";

closebtn.addEventListener("click", function(){
    contDiv.classList.add("hide");
    closebtn.classList.add("hide");
    openbtn.classList.remove("hide");
});

openbtn.addEventListener("click", function(){
    contDiv.classList.remove("hide");
    closebtn.classList.remove("hide");
    openbtn.classList.add("hide");
});

input.onfocus=function(){
    
    input.style.border="4px dotted purple";

}

input.onkeyup=function(){
sessionStorage.setItem("input", input.value);
}
if(sessionStorage.length >0){
    
    sessionStorage.getItem("input")
}

if(localStorage.length>0){
    document.body.style.background=localStorage.color;
}

function setColor(color){
    localStorage.setItem("color",color);
    document.body.style.background=color;
}






