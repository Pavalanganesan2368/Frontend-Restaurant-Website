const form = document.getElementById("loginForm");
const result = document.getElementById("result");

form.addEventListener("submit", async function(e) {

    e.preventDefault();

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }

    form.classList.add("was-validated");

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("user.json");
        const data = await response.json();

        const userFound = data.users.find(user =>
            user.username === username &&
            user.password === password
        );

        if (userFound) {
            result.className = "text-success mt-3";
            result.textContent = "Login Successful 🎉";
            window.location.href = "main.html";
        } else {
            result.className = "text-danger mt-3";
            result.textContent = "Invalid Username or Password ❌";
        }

    } catch (error) {
        result.className = "text-warning mt-3";
        result.textContent = "Cannot read user.json (Run Live Server)";
    }

});
