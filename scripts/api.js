import { API_KEY } from "./config.js";

const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchTrendingMovies() {

    try {

        const response = await fetch(
            `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch movies");
        }

        const data = await response.json();

        return data.results;

    } catch (error) {

        console.error(error);

        return [];

    }

}