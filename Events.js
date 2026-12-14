<script>
const imgs = ["Event.jpg", "Eventi1.jpg", "Eventi4.jpg", "Eventi5.jpg", "Wedding.jpg", "sport.webp", "Yoga.png"];

document.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (e.target.matches(".more") && card) {
        alert(`${card.querySelector("h2").textContent}\nStatus: ${card.querySelector("span").textContent}\n${card.querySelector("p").textContent}`);
    }
});

document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const list = document.getElementById("list");
    const [t, s, d] = ["t", "s", "d"].map((id) => document.getElementById(id).value.trim());
    if (!t || !s || !d) return;

    const img = imgs[list.children.length % imgs.length];
    list.insertAdjacentHTML("beforeend", `
        <article class="card">
            <img src="${img}" alt="${t}" />
            <h2>${t}</h2>
            <p>${d}</p>
            <span>${s}</span>
            <button type="button" class="more">Discover More</button>
        </article>
    `);
    e.target.reset();
});
</script>