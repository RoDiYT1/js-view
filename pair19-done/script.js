
let form = document.querySelector('#register-form');
let userName = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    input.setAttribute('aria-invalid', 'false');
    document.querySelector(errorId).textContent = "";
    return true;
}

function validateName(){
    if(userName.value.trim().length < 2){
        return showError(userName, "#username-error", "Name must be >2 symbols");
    }
    return showSuccess(userName, "#username-error");
}

function validateEmail(){
    if(email.value.trim() === "" || email.validity.typeMismatch){
        return showError(email, "#email-error", "введіть імеел");
    }
    return showSuccess(email, "#email-error");
}

function validatePassword(){
    if(password.value.trim() === "" || password.value.trim().length < 8){
        return showError(password, "#pass-error", "пороллье мінімум 8 символів");
    }
    return showSuccess(password, "#pass-error");
}

function validateConfirmPassword(){
    if (confirmPassword.value.trim() === "" || confirmPassword.value !== password.value){
        return showError(confirmPassword, "#confirm-error", "парролі не мпівпадають");
    }
    return showSuccess(confirmPassword, "#confirm-error");
}

function validateTerms(){
    if (!terms.checked){
        return showError(terms, "#field-error", "Потрібно погодитись з умовами");
    }
    return showSuccess(terms, "#field-error");
}

function updateStrength(){
    let strengthBar = document.querySelector("#strength-bar");
    let strengthText = document.querySelector("#strength-text");
    let length = password.value.length;

    if(length === 0){
        strengthBar.style.width = "0";
        strengthText.textContent = "Надійність пароля";
    }

    else if(length < 8){
        strengthBar.style.width = "25%";
        strengthBar.style.background = "red";
        strengthText.textContent = "Слабкий пароль";
    }

    else if(length < 12){
        strengthBar.style.width = "60%";
        strengthBar.style.background = "orange";
        strengthText.textContent = "Середній пароль";
    }

    else{
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
        strengthText.textContent = "Сильний пароль";
    }
}

form.addEventListener('submit', function(event){
    event.preventDefault();
    result.textContent = "";

    let nameOK = validateName();
    let emailOK = validateEmail();
    let passwordOK = validatePassword();
    let confirmPasswordOK = validateConfirmPassword();
    let termsOK = validateTerms();

    if (nameOK && emailOK && passwordOK && confirmPasswordOK && termsOK){
        result.textContent = `Вітамо ${userName.value.trim()}, всьо успішно заповнено`;
    } else {
        form.querySelector(".invalid").focus();
    }
});

userName.addEventListener("input", function(){
    result.textContent = "";
    validateName();
});

email.addEventListener("input", function(){
    result.textContent = "";
    validateEmail();
});

password.addEventListener("input", function(){
    result.textContent = "";
    validatePassword();
    updateStrength();

    if(confirmPassword.value !== ""){
        validateConfirmPassword();
    }
});

confirmPassword.addEventListener("input", function(){
    result.textContent = "";
    validateConfirmPassword();
});

terms.addEventListener("change", function(){
    result.textContent = "";
    validateTerms();
});

let togglePassword = document.querySelector("#toggle-password");

togglePassword.addEventListener("click", function(){
    if (password.type === "password"){
        password.type = "text";
    } else {
        password.type = "password";
    }
});
