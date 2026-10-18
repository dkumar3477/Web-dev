const heading = document.getElementById("heading").innerText;
const para = document.getElementById("paratext").innerText;
const btn = document.getElementById("btnlabel").innerText;

console.log(heading);
console.log(para);
console.log(btn);

// // change the html text....

console.log(heading.innerHTML);
console.log(para.innerText);
console.log(btn.innerText);

heading.innerText = "Dheeraj kumar";
heading.innerHTML = " Rupesh";
heading.innerText  = "Sourabh";

// for update

function updateMyName(){
    const myName = document.getElementById("myName").
    paraText.innerText = "Welcome to your learning";
}


