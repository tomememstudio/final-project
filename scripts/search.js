import { searchMovies } from "./api.js";
import { displayMovies } from "./ui.js";

export function initializeSearch() {

    const searchButton =
        document.getElementById("search-btn");

    const searchInput =
        document.getElementById("search-input");

    // Search when button is clicked
    searchButton.addEventListener(
        "click",
        async () => {

            const query =
                searchInput.value.trim();

            if (!query) return;

            const movies =
                await searchMovies(query);

            displayMovies(movies);

        }
    );

    // Search when Enter key is pressed
    searchInput.addEventListener(
        "keydown",
        async (event) => {

            if (event.key === "Enter") {

                const query =
                    searchInput.value.trim();

                if (!query) return;

                const movies =
                    await searchMovies(query);

                displayMovies(movies);

            }

        }
    );

}