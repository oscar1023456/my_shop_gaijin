let loginForm = document.getElementById("login-form");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (localStorage.getItem("usersname")) {
        alert("No users found. Please register first.");
    }else {
            let users = JSON.parse(localStorage.getItem("usersname"));
            let email = document.getElementById("email").value.trim();
            let password = document.getElementById("password").value;

            let currentUser = users.find((index) => index.email === email && index.password === password);
            if (currentUser) {localStorage.setItem("currentUser", JSON.stringify(currentUser));
                localStorage.setItem("currentUser", JSON.stringify(currentUser));
                location.href = "mainpage.html";
            } else {
                alert("Invalid email or password.");
            }
        }
});