const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

document.getElementById("lastModified").textContent =
    "Last Modified: " + document.lastModified;

let currentPage = 1;
let currentMovies = [];

import { fetchTrendingMovies } from "./api.js";

import {
    displayMovies,
    appendMovies
} from "./ui.js";

import {
    getFavorites
} from "./storage.js";

import { initializeSearch } from "./search.js";
import { initializeGenres } from "./genre.js";
import { initializeFavorites } from "./favorites.js";
import { initializeTheme } from "./theme.js";

import {
    openModal,
    closeModal
} from "./modal.js";

async function init() {

    initializeSearch();
    initializeGenres();
    initializeFavorites();
    initializeTheme();

    console.log(
        "Favorites:",
        getFavorites()
    );

    const spinner =
        document.getElementById(
            "loading-spinner"
        );

    try {

        spinner.classList.remove(
            "hidden"
        );

        const movies =
            await fetchTrendingMovies();

        currentMovies = movies;

        displayMovies(movies);

        spinner.classList.add(
            "hidden"
        );

    } catch (error) {

        spinner.classList.add(
            "hidden"
        );

        document.getElementById(
            "movie-container"
        ).innerHTML =
            "<p>Unable to load movies.</p>";

    }

    const loadMoreBtn =
        document.getElementById(
            "load-more-btn"
        );

    loadMoreBtn.addEventListener(
        "click",
        async () => {

            try {

                spinner.classList.remove(
                    "hidden"
                );

                currentPage++;

                const movies =
                    await fetchTrendingMovies(
                        currentPage
                    );

                currentMovies = [
                    ...currentMovies,
                    ...movies
                ];

                appendMovies(movies);

                spinner.classList.add(
                    "hidden"
                );

            } catch (error) {

                spinner.classList.add(
                    "hidden"
                );

                console.error(error);

            }

        }
    );

    document.addEventListener(
        "click",
        (event) => {

            if (
                event.target.classList.contains(
                    "favorite-btn"
                )
            ) {
                return;
            }

            const card =
                event.target.closest(
                    ".movie-card"
                );

            if (!card) return;

            const movieId =
                card.dataset.id;

            const movie =
                currentMovies.find(
                    m => m.id == movieId
                );

            if (movie) {

                openModal(movie);

            }

        }
    );

    document
        .getElementById(
            "close-modal"
        )
        .addEventListener(
            "click",
            closeModal
        );

}

init();