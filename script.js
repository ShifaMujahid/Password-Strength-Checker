const password = document.getElementById("password");
const strengthText = document.getElementById("strength-text");

password.addEventListener("input", () =>     //Every time the user types or deletes a character, the function runs. Real time feedback.
    {
    const value = password.value;
    let score = 0;

    // Rules
    if (value.length >= 8) {
        score++;
        document.getElementById("length").style.color = "green";
    } else {
        document.getElementById("length").style.color = "gray";
    }

    if (/[A-Z]/.test(value)) {                             //.test(value) --> returns true if at least one exists
        score++;
        document.getElementById("uppercase").style.color = "green";
    } else {
        document.getElementById("uppercase").style.color = "gray";
    }

    if (/[a-z]/.test(value)) {
        score++;
        document.getElementById("lowercase").style.color = "green";
    } else {
        document.getElementById("lowercase").style.color = "gray";
    }

    if (/[0-9]/.test(value)) {
        score++;
        document.getElementById("number").style.color = "green";
    } else {
        document.getElementById("number").style.color = "gray";
    }

    if (/[^A-Za-z0-9]/.test(value)) {                   // ^ inside brackets means NOT. Any character that is not a letter or number
        score++;
        document.getElementById("special").style.color = "green";
    } else {
        document.getElementById("special").style.color = "gray";
    }

    // Strength result
    if (score <= 2) {
        strengthText.textContent = "Strength: Weak";
        strengthText.style.color = "red";
    } else if (score <= 4) {
        strengthText.textContent = "Strength: Medium";
        strengthText.style.color = "orange";
    } else {
        strengthText.textContent = "Strength: Strong";
        strengthText.style.color = "green";
    }
});
