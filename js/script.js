
// BUSCADOR Y FILTROS
const searchInput = document.getElementById("searchInput");

const filterButtons = document.querySelectorAll(".filter-button");

const gameCards = document.querySelectorAll(".game-card");

const noResults = document.getElementById("noResults");

let currentFilter = "todos";


// FUNCION PARA FILTRAR VIDEOJUEGOS
function filterGames() {

    const searchText = searchInput.value.toLowerCase();

    let visibleGames = 0;

    gameCards.forEach(function(card) {

        const title = card.querySelector("h3").textContent.toLowerCase();

        const category = card.dataset.category;

        const matchesSearch = title.includes(searchText);

        const matchesFilter =
            currentFilter === "todos" || category === currentFilter;

        if (matchesSearch && matchesFilter) {

            card.style.display = "block";

            visibleGames++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.hidden = visibleGames !== 0;
}


// EVENTO DEL BUSCADOR
searchInput.addEventListener("input", filterGames);


// EVENTOS DE LOS FILTROS
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(item) {

            item.classList.remove("active");

        });

        button.classList.add("active");

        filterGames();

    });

});


// VENTANA DE DETALLES
const gameDialog = document.getElementById("gameDialog");

const dialogTitle = document.getElementById("dialogTitle");

const dialogDescription = document.getElementById("dialogDescription");

const closeDialog = document.getElementById("closeDialog");


// BOTONES PARA VER DETALLES
const detailButtons = document.querySelectorAll(".details-button");

detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const title = button.dataset.title;

        const description = button.dataset.description;

        dialogTitle.textContent = title;

        dialogDescription.textContent = description;

        gameDialog.showModal();

    });

});


// CERRAR VENTANA
closeDialog.addEventListener("click", function() {

    gameDialog.close();

});


// CERRAR AL HACER CLIC FUERA
gameDialog.addEventListener("click", function(event) {

    if (event.target === gameDialog) {

        gameDialog.close();

    }

});
