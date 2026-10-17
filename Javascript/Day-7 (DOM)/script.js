let text = document.querySelector("h1").innerText;
console.log(text + " Dheeraj kumar");

function submit(){
    console.log("submit Button clicked");

    const nm = document.querySelector("#fullName").value.trim();
    const em = document.querySelector("#email").value.trim( );
    const ph = document.querySelector("#number").value.trim();
    const gd = document.querySelector("#gender").value.trim( );

    console.log("Full Name :" , nm );
    console.log("email :" , em );
    console.log("Mob.number :" , nm );
    console.log("Gender:" , em );

}

function submit2(){
    const formData = [];

    
}