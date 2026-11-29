document.getElementById("staffRegisterForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const form = this;
    const last = document.getElementById("staffLast").value.trim();
    const first = document.getElementById("staffFirst").value.trim();
    const middle = document.getElementById("staffMiddle").value.trim();
    const suffix = document.getElementById("staffSuffix").value.trim();
    const email = document.getElementById("staffEmail").value.trim().toLowerCase();
    const password = document.getElementById("staffPassword").value;
    const confirm = document.getElementById("staffConfirm").value;
    const message = document.getElementById("message");

    function show(text, color) {
        message.textContent = text;
        message.style.color = color;
    }

    if (!last || !first) {
        show("Please enter the last name and first name.", "#B85C5C");
        return;
    }

    if (password.length < 6) {
        show("Password must be at least 6 characters.", "#B85C5C");
        return;
    }

    if (password !== confirm) {
        show("Passwords do not match.", "#B85C5C");
        return;
    }

    try {

        const formData = new FormData();

        formData.append("last_name", last);
        formData.append("first_name", first);
        formData.append("middle_name", middle);
        formData.append("suffix", suffix);
        formData.append("email", email);
        formData.append("password", password);

        const response = await fetch(
            "API/register_staff.php",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.json();

        if (result.success) {

            show("Staff account created!", "#6B8E6B");

            /* I-clear para makapag-register pa ng iba */
            form.reset();

        } else {

            show(result.message, "#B85C5C");

        }

    } catch (error) {

        console.error(error);

        show("Unable to connect to the server.", "#B85C5C");

    }

});