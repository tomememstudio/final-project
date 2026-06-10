const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

document.getElementById("lastModified").textContent =
    "Last Modified: " + document.lastModified;
import { fetchTrendingMovies } from "./api.js";
import { displayMovies } from "./ui.js";

async function init() {
    console.log("CineVault Started");

    const movies = await fetchTrendingMovies();

    displayMovies(movies);
}

init();    