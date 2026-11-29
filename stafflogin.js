/* Saan pupunta ang staff pagkatapos mag-login */
const STAFF_HOME = "admindashboard.html";

document.getElementById("staffLoginForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.getElementById("staffEmail").value.trim().toLowerCase();
    const password = document.getElementById("staffPassword").value;
    const message = document.getElementById("message");

    function showMessage(text, color) {
        message.textContent = text;
        message.style.color = color;
    }

    if (!email || !password) {
        showMessage(
            "Please enter your email and password.",
            "#B85C5C"
        );
        return;
    }

    try {

        const formData = new FormData();

        formData.append("email", email);
        formData.append("password", password);

        const response = await fetch(
            "API/login_staff.php",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.json();

        if (!result.success) {

            showMessage(
                result.message,
                "#B85C5C"
            );

            return;
        }

        /*
         * Staff successfully logged in.
         * Remove any existing admin session.
         */
        localStorage.removeItem("adminLoggedIn");
        localStorage.removeItem("currentAdmin");

        localStorage.setItem("staffLoggedIn", "true");
        localStorage.setItem("currentRole", "staff");
        localStorage.setItem("currentStaff", result.staff.email);
        localStorage.setItem("currentStaffName", result.staff.full_name);
        localStorage.setItem("currentStaffId", result.staff.staff_id);

        showMessage(
            "Login successful!",
            "#6B8E6B"
        );

        setTimeout(function () {
            window.location.href = STAFF_HOME;
        }, 700);

    } catch (error) {

        console.error("Login error:", error);

        showMessage(
            "Unable to connect to the server.",
            "#B85C5C"
        );
    }

});