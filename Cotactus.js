const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const response = document.getElementById("response");

    if (name === "" || email === "" || message === "") {
        response.style.color = "red";
        response.textContent = "Please fill in all fields!";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        response.style.color = "red";
        response.textContent = "Please enter a valid email!";
        return;
    }

    response.style.color = "green";
    response.textContent = "Your message has been submitted successfully!";

    form.reset();

});