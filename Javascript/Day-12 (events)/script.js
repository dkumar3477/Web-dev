function showclick(){
    alert("click button  using Html");
}

document.getElementById("clickButton").addEventListener("click",ShowAlert2);

function ShowAlert2(){
    alert("click Me Button clicked using js evenst");
}

document.getElementById("box").addEventListener("click" , () =>{
    document.getElementById("box").innerHTML="This box was clicked";
})

document.getElementById("para").addEventListener("mouseover" , () =>{
document.getElementById("para").innerText="Pointer is over the paragraph";
});

document.getElementById("para1").addEventListener("mouseover" , () =>{
document.getElementById("para1").innerText="mouse button pressed";
});

document.getElementById("para1").addEventListener("mouseout" , () =>{
document.getElementById("para1").innerText="mouse button Relesed";
});


document.getElementById("fullName").addEventListener("click" , () =>{
    console.log(document.getElementById("fullName").value.trim());
})