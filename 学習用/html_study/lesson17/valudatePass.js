const password =
    document.getElementById("password");

const confirmPassword =
    document.getElementById("confirm-password");

function validatePassword() {
    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity(
            "パスワードが一致していません。"
        );
    } else {
        confirmPassword.setCustomValidity("");
    }
}

password.addEventListener("input", validatePassword);

confirmPassword.addEventListener(
    "input",
    validatePassword
);