const togglePasswordBtn = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

togglePasswordBtn.addEventListener('click', function() {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        togglePasswordBtn.textContent = 'Hide Password';
    } else {
        passwordInput.type = 'password';
        togglePasswordBtn.textContent = 'Show Password';
    }
});

const form = document.querySelector('form');
form.addEventListener('submit', function (event) {
    event.preventDefault();
    const passwordin = document.querySelector('#password').value;
    const message = document.querySelector('#msg');
    const tip = document.querySelector('#tip');
    document.querySelector('#len').textContent = "";
    document.querySelector('#up').textContent = "";
    document.querySelector('#lo').textContent = "";
    document.querySelector('#no').textContent = "";
    document.querySelector('#sp').textContent = "";
    message.textContent = "";

    tip.textContent = "Create a password with atleast one special character,one number,one UPPERCASE,one lowercase";

    const tip2=tip.textContent;
    let isValid = true;

    if (passwordin.length < 8) {
        const len = document.querySelector('#len');
        len.textContent = "Password must be at least 8 characters long";
        isValid = false;
        console.log(tip2);
    }
    if (!/[A-Z]/.test(passwordin)) {       
        const up = document.querySelector('#up');
       
        up.textContent = "Password must have atleast one UPPERCASE letter";
        isValid = false;
        console.log(tip2);

    }
    if (!/[a-z]/.test(passwordin)) {
        const lo = document.querySelector('#lo');
        lo.textContent = "Password must have at least one lowercase";
        isValid = false;
        console.log(tip2);

    }
    if (!/[0-9]/.test(passwordin)) {
        const no = document.querySelector('#no');
        no.textContent = "Password must contain atleat one number";
        isValid = false;
        console.log(tip2);

    }
    if (!/[@!#$^%&*/~_+=-]/.test(passwordin)) {
        const sp = document.querySelector('#sp');
        sp.textContent = "Password must contain atleast one special character";
        isValid = false;
        console.log(tip2);

    }
    
    if (isValid) {
        message.textContent = "Password is valid.";
        tip.textContent="no tip";
    }
});