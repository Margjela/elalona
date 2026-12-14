function togglePassword(id, btn) {
    const input = document.getElementById(id);
    const hidden = input.type === "password";
    input.type = hidden ? "text" : "password";
    btn.textContent = hidden ? "Hide" : "Show";
}

document.getElementById("LoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPassword").value;
    if (!email || !pass) return;

    alert(`Welcome back, ${email}!`);
    window.location.href = "Index.html";
});