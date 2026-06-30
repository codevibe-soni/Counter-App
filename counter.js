let count = 0;
let btn1 = document.querySelector("#increase");
let div = document.querySelector(".screen");

function updateScreen(){
 div.innerText = count;
 if(count>0){
    div.style.backgroundColor = "#10b981";
 } else if(count == 0){
    div.style.backgroundColor = "#9CA3AF";
 } else{
    div.style.backgroundColor = "#fca5a5";
 }
}

btn1.addEventListener("click", function(){
    // console.log("+ is clicked");
    // console.dir(btn1);
    count++;
   updateScreen();


});

let btn2 = document.querySelector("#decrease");
btn2.addEventListener("click",function(){
    count--;
   updateScreen();

});

let btn3 = document.querySelector("#reset");
btn3.addEventListener("click",function(){
    count = 0;
updateScreen();

});