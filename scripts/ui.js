export function displayMovies(movies) {

    const movieContainer =
        document.getElementById("movie-container");

    movieContainer.innerHTML = "";

    movies.forEach(movie => {

        const posterUrl =
            `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

        movieContainer.innerHTML += `
            <div class="movie-card" data-id="${movie.id}">

                <img
                    src="${posterUrl}"
                    alt="${movie.title}"
                >

                <div class="movie-info">

                    <h3>${movie.title}</h3>

                    <p>
                        ⭐ ${movie.vote_average.toFixed(1)}
                    </p>

                    <button
                        class="favorite-btn"
                        data-id="${movie.id}"
                        data-title="${movie.title}"
                        data-poster="${movie.poster_path}"
                        data-rating="${movie.vote_average}"
                    >
                        ❤️ Save
                    </button>

                </div>

            </div>
        `;

    });

}

export function displayGenres(genres) {

    const genreContainer =
        document.getElementById("genre-container");

    genreContainer.innerHTML = "";

    genres.forEach(genre => {

        genreContainer.innerHTML += `
            <button
                class="genre-btn"
                data-id="${genre.id}"
            >
                ${genre.name}
            </button>
        `;

    });

}

export function appendMovies(movies) {

    const movieContainer =
        document.getElementById("movie-container");

    movies.forEach(movie => {

        const posterUrl =
            `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

        movieContainer.innerHTML += `
            <div class="movie-card" data-id="${movie.id}">

                <img
                    src="${posterUrl}"
                    alt="${movie.title}"
                >

                <div class="movie-info">

                    <h3>${movie.title}</h3>

                    <p>
                        ⭐ ${movie.vote_average.toFixed(1)}
                    </p>

                    <button
                        class="favorite-btn"
                        data-id="${movie.id}"
                        data-title="${movie.title}"
                        data-poster="${movie.poster_path}"
                        data-rating="${movie.vote_average}"
                    >
                        ❤️ Save
                    </button>

                </div>

            </div>
        `;

    });

}

export function displayFavorites(favorites) {

    const container =
        document.getElementById(
            "favorites-container"
        );

    container.innerHTML = "";

    if (favorites.length === 0) {

        container.innerHTML =
            "<p>No favorites saved.</p>";

        return;

    }

    favorites.forEach(movie => {

        const posterUrl =
            `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

        container.innerHTML += `
            <div class="movie-card">

                <img
                    src="${posterUrl}"
                    alt="${movie.title}"
                >

                <div class="movie-info">

    <h3>${movie.title}</h3>

    <p>
        ⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
    </p>

    <button
        class="remove-favorite-btn"
        data-id="${movie.id}"
    >
        🗑 Remove
    </button>

</div>

            </div>
        `;

    });

}