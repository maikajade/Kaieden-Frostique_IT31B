document.getElementById("loginForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.getElementById("adminEmail").value.trim().toLowerCase();
    const password = document.getElementById("adminPassword").value;
    const message = document.getElementById("message");

    try {
        const formData = new FormData();
        formData.append("email", email);
        formData.append("password", password);

        const response = await fetch("API/login_admin.php", { method: "POST", body: formData });
        const data = await response.json();

        if (data.success) {

            // Admin ang naka-login, kaya burahin ang staff session
            localStorage.removeItem("staffLoggedIn");
            localStorage.removeItem("currentStaff");

            localStorage.setItem("adminLoggedIn", "true");
            localStorage.setItem("currentRole", "admin");
            localStorage.setItem("currentAdmin", data.email);

            message.textContent = "Login successful!";
            message.style.color = "#6B8E6B";

            setTimeout(function () {
                window.location.href = "admindashboard.html";
            }, 700);

        } else {

            message.textContent = data.message || "Incorrect email or password.";
            message.style.color = "#B85C5C";

        }

    } catch (error) {

        message.textContent = "Could not connect to the server.";
        message.style.color = "#B85C5C";

    }

});