export function displayMovies(movies) {

    const movieContainer =
        document.getElementById("movie-container");

    movieContainer.innerHTML = "";

    movies.forEach(movie => {

        const posterUrl =
            `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

        movieContainer.innerHTML += `
            <div class="movie-card">

                <img
                    src="${posterUrl}"
                    alt="${movie.title}"
                >

                <div class="movie-info">

                    <h3>${movie.title}</h3>

                    <p>
                        ⭐ ${movie.vote_average.toFixed(1)}
                    </p>

                </div>

            </div>
        `;

    });

}