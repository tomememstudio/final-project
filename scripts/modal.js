import {
    fetchMovieTrailer
} from "./api.js";
export async function openModal(movie) {

    const modal =
        document.getElementById(
            "movie-modal"
        );

    const modalBody =
        document.getElementById(
            "modal-body"
        );

    const posterUrl =
        `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

    const trailer =
        await fetchMovieTrailer(
            movie.id
        );

    let trailerHTML = "";

    if (trailer) {

        trailerHTML = `
            <iframe
                width="100%"
                height="400"
                src="https://www.youtube.com/embed/${trailer.key}"
                title="Movie Trailer"
                frameborder="0"
                allowfullscreen>
            </iframe>
        `;

    }

    modalBody.innerHTML = `

        <img
            src="${posterUrl}"
            alt="${movie.title}"
        >

        <h2>${movie.title}</h2>

        <p>
            ⭐ ${movie.vote_average.toFixed(1)}
        </p>

        <p>
            Release Date:
            ${movie.release_date}
        </p>

        <p>
            ${movie.overview}
        </p>

        ${trailerHTML}

    `;

    modal.classList.remove(
        "hidden"
    );

}
export function closeModal() {

    document
        .getElementById(
            "movie-modal"
        )
        .classList.add(
            "hidden"
        );

}