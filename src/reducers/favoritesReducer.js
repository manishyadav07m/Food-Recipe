export const favoritesReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_FAVORITE':
            const newFavorites = [...state.favorites, action.payload];
            localStorage.setItem("favorites", JSON.stringify(newFavorites));
            return {
                ...state,
                favorites: newFavorites
            };
        case 'REMOVE_FAVORITE':
            const filteredFavorites = state.favorites.filter((meal) => meal.idMeal !== action.payload);
            localStorage.setItem("favorites", JSON.stringify(filteredFavorites));
            return {
                ...state,
                favorites: filteredFavorites
            };
        case 'LOAD_FAVORITES':
            return {
                ...state,
                favorites: action.payload
            };
        default:
            return state;
    }
};
