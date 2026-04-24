import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { favoritesReducer } from '../reducers/favoritesReducer';

const initialState = {
    favorites: []
};

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
    const [state, dispatch] = useReducer(favoritesReducer, initialState);

    useEffect(() => {
        const storedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
        dispatch({ type: 'LOAD_FAVORITES', payload: storedFavorites });
    }, []);

    const addToFavorites = (meal) => {
        if (!state.favorites.find((x) => x.idMeal === meal.idMeal)) {
            dispatch({ type: 'ADD_FAVORITE', payload: meal });
        }
    };

    const removeFromFavorites = (idMeal) => {
        dispatch({ type: 'REMOVE_FAVORITE', payload: idMeal });
    };

    const isFavorite = (idMeal) => {
        return !!state.favorites.find((meal) => meal.idMeal === idMeal);
    };

    return (
        <FavoritesContext.Provider value={{ favorites: state.favorites, addToFavorites, removeFromFavorites, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavoritesContext = () => useContext(FavoritesContext);
