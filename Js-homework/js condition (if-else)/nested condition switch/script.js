let age = 18;
let haslicense = true;

if(age>= 18){
    if(haslicense){
        console.log("You can drive");
    }
}



let loggedIn = true;
let isAdmin = false;

if(loggedIn){
    if(isAdmin){
        console.log("welcome admin");
    } else{
        console.log("welcome user");
    } 
}
    else{
        console.log("Plese login");
    }


    //  2nd answer


let choice = 23;

switch(choice){
    case 1:
       console.log("Home");
       break;

    case 2:
       console.log("About");
       break;

    case 3:
       console.log("Contact");
       break;

       default:
        console.log("invalide choice");
}