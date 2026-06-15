const FAVORITES_KEY = "cinevaultFavorites";

export function getFavorites() {

    return JSON.parse(
        localStorage.getItem(FAVORITES_KEY)
    ) || [];

}

export function saveFavorites(favorites) {

    localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(favorites)
    );

}
export function addFavorite(movie) {

    const favorites =
        getFavorites();

    const exists =
        favorites.some(
            favorite =>
                favorite.id === movie.id
        );

    if (!exists) {

        favorites.push(movie);

        saveFavorites(favorites);

    }

}
export function removeFavorite(movieId) {

    const favorites =
        getFavorites();

    const updatedFavorites =
        favorites.filter(
            movie =>
                movie.id !== movieId
        );

    saveFavorites(
        updatedFavorites
    );

}