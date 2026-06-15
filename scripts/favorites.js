import { addFavorite } from "./storage.js";

import {
    initializeTheme
} from "./theme.js";
import {
    getFavorites,
    removeFavorite
}
    from "./storage.js";

import { displayFavorites }
    from "./ui.js";

export function initializeFavorites() {

    document.addEventListener(
        "click",
        (event) => {

            if (
                event.target.classList.contains(
                    "favorite-btn"
                )
            ) {

                const card =
                    event.target.closest(
                        ".movie-card"
                    );

                const movieId =
                    Number(
                        event.target.dataset.id
                    );

                const movieTitle =
                    card.querySelector(
                        "h3"
                    ).textContent;

                const movie = {

                    id: Number(event.target.dataset.id),

                    title: event.target.dataset.title,

                    poster_path: event.target.dataset.poster,

                    vote_average: Number(event.target.dataset.rating) || 0

                };

                addFavorite(movie);

                alert(
                    `${movieTitle} added to favorites`
                );

            }

        }
    );

}
export function loadFavoritesPage() {

    const favorites =
        getFavorites();

    displayFavorites(favorites);

    initializeFavoritesSearch(
        favorites
    );

}
function initializeFavoritesSearch(
    favorites
) {

    const searchInput =
        document.getElementById(
            "favorites-search"
        );

    searchInput.addEventListener(
        "input",
        () => {

            const query =
                searchInput.value
                    .toLowerCase();

            const filtered =
                favorites.filter(
                    movie =>
                        movie.title
                            .toLowerCase()
                            .includes(query)
                );

            displayFavorites(
                filtered
            );

        }
    );

}
if (
    document.getElementById(
        "favorites-container"
    )
) {
    initializeTheme();
    loadFavoritesPage();

}
document.addEventListener(
    "click",
    (event) => {

        if (
            event.target.classList.contains(
                "remove-favorite-btn"
            )
        ) {

            const movieId =
                Number(
                    event.target.dataset.id
                );

            removeFavorite(
                movieId
            );

            loadFavoritesPage();

        }

    }
);