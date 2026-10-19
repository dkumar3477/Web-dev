const H = document.createElement("h2");

const P = document.createElement("p");

const B = document.createElement("button");

H.classList.add("text-info");

H.textContent = ("sub heading");
P.textContent = ("Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maxime numqua");


B.classList.add("btn" , "btn-primary");
B.innerText = "Submit";


const div = document.getElementById("task1");

//  to add some things 
div.appendChild(H);
div.appendChild(P);
div.appendChild(B);

// to add some personal word use append

H.append(" Welcome budduy");

//  to remove 
// H.remove();

