function togglePassword(id, btn) {
    const input = document.getElementById(id);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.textContent = show ? "Hide" : "Show";
}

document.getElementById("registerForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const p1 = document.getElementById("registerPassword").value;
    const p2 = document.getElementById("confirmPassword").value;
    if (p1 !== p2) return alert("Passwords do not match!");
    alert(`Account created for ${document.getElementById("fullName").value.trim()}!`);
    location.href = "signin.html";
});

document.getElementById("LoginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    alert(`Welcome back, ${document.getElementById("loginEmail").value.trim()}!`);
    location.href = "Index.html";
});