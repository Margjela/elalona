const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function(event) {
    event.preventDefault();

    if (!searchBox.classList.contains("active")) {
        searchBox.classList.add("active");
    } else {
        searchEvents();
    }
});

function searchEvents() {
    const searchValue = searchInput.value.trim();

    if (searchValue !== "") {
        window.location.href = "Events.html?search=" + searchValue;
    } else {
        alert("Please enter an event name!");
    }
}

searchInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchEvents();
    }
});