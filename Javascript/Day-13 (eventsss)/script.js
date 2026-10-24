
const showAssBtn = document.getElementById("showAssingmentNotification");
const showAttBtn = document.getElementById("showAttendenceNotification");
const stopAssBtn = document.getElementById("StopAssingmentNotification");

const assPara = document.getElementById("AssignmentNotification");
const attPara = document.getElementById("AttendenceNotification");

// Assignment notification function
function ShowAssingment() {
    assPara.textContent = "Your assignment deadline is approaching!";
}

showAssBtn.addEventListener("click", ShowAssingment);

// Attendance notification
showAttBtn.addEventListener("click", () => {
    attPara.textContent = "Please check your attendance status!";
});

// Stop assignment notification
stopAssBtn.addEventListener("click", () => {
    showAssBtn.removeEventListener("click", ShowAssingment);

    assPara.textContent = "Your assignment notification is stopped.";
});


const parent = document.getElementById("outer");
const child = document.getElementById("inner");

parent.addEventListener("click", () =>{
    console.log("parent clicked");
});

child.addEventListener("click", () =>{
    console.log("child clicked");
});


