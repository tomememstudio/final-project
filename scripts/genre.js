import {
    fetchGenres,
    fetchMoviesByGenre
} from "./api.js";

import {
    displayGenres,
    displayMovies
} from "./ui.js";

export async function initializeGenres() {

    const genres =
        await fetchGenres();

    displayGenres(genres);

    document
        .getElementById("genre-container")
        .addEventListener(
            "click",
            async (event) => {

                if (
                    event.target.classList.contains(
                        "genre-btn"
                    )
                ) {

                    const genreId =
                        event.target.dataset.id;

                    const movies =
                        await fetchMoviesByGenre(
                            genreId
                        );

                    displayMovies(movies);

                }

            }
        );

}