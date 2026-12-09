const form = document.getElementById("search-form");
const input = document.getElementById("search-input");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const busqueda = input.value.trim();

    if (busqueda !== "") {
        window.location.href =
            `https://www.google.com/search?q=${encodeURIComponent(busqueda)}`;
    }
});
