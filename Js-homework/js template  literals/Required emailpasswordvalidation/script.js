    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const checkEmailBtn = document.getElementById('checkEmailBtn');
    const checkPasswordBtn = document.getElementById('checkPasswordBtn');

    checkEmailBtn.addEventListener('click', () => {
        if (emailInput.checkValidity()) {
            console.log("Email Status: VALID");
        } else {
            console.log("Email Status: INVALID");
        }
    });

    checkPasswordBtn.addEventListener('click', () => {
        const passwordValue = passwordInput.value;
        const currentLength = passwordValue.length;

        if (currentLength === 0) {
            console.log("Password Status: INVALID");
        } else if (currentLength >= 8 && currentLength <= 20) {
            console.log("Password Status: VALID");
        } else {
            console.log("Password Status: INVALID");
        }
    });