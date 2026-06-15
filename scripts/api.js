import { API_KEY } from "./config.js";

const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchTrendingMovies(page = 1) {

    try {

        const response = await fetch(
            `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&page=${page}`
        );

        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status}`
            );
        }

        const data = await response.json();

        return data.results;

    } catch (error) {

        console.error(error);

        return [];

    }

}

export async function searchMovies(query) {

    try {

        const response = await fetch(
            `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status}`
            );
        }

        const data = await response.json();

        return data.results;

    } catch (error) {

        console.error("Search Error:", error);

        return [];

    }

}
export async function fetchGenres() {

    try {

        const response = await fetch(
            `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch genres");
        }

        const data = await response.json();

        return data.genres;

    } catch (error) {

        console.error(error);

        return [];

    }

}
export async function fetchMoviesByGenre(genreId) {

    try {

        const response = await fetch(
            `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch genre movies");
        }

        const data = await response.json();

        return data.results;

    } catch (error) {

        console.error(error);

        return [];

    }

}
export async function fetchMovieTrailer(movieId) {

    try {

        const response = await fetch(
            `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`
        );

        const data =
            await response.json();

        const trailer =
            data.results.find(
                video =>
                    video.type === "Trailer" &&
                    video.site === "YouTube"
            );

        return trailer;

    } catch (error) {

        console.error(error);

        return null;

    }

}