const Form1 = document.getElementById("form1");

Form1.addEventListener("submit", (e) => {
    e.preventDefault();

    const newpassword = new FormData(Form1);
    const nm = newpassword.get("studentName");

    let isValid = true;

    for (let i=0; i < nm.length; i++){
        if (
            (nm.charAt(i) >= "A" && nm.charAt(i) <= "Z") ||
            (nm.charAt(i) >= "a" && nm.charAt(i) <= "z") ||
            nm.charAt(i) === " "
        ) {
        } 
        else {
            isValid = false;
            break;
        }
    }

    if (isValid) {
        console.log("Valid Name");
    } else {
        console.log("Not Valid Name");
    }

    // if(/[A-Za-z]+$/.test(nm)? )
});