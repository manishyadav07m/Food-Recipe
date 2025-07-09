import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { mealReducer } from '../reducers/mealReducer';
import { startFetchCategories } from '../actions/mealsActions';

// Initial State
const initialState = {
  categories: [],
  categoryLoading: false,
  categoryError: false,

  categoryMeals: [],
  categoryMealsLoading: false,
  categoryMealsError: false,

  meals: [],
  mealsLoading: false,
  mealsError: false,

  meal: [],
  mealLoading: false,
  mealError: false,
};

// Create Context
const MealContext = createContext();

// Provider Component
export const MealProvider = ({ children }) => {
  const [state, dispatch] = useReducer(mealReducer, initialState);

  // Fetch categories on mount
  useEffect(() => {
    startFetchCategories(dispatch);
  }, []);

  return (
    <MealContext.Provider
      value={{
        ...state,
        dispatch,
        startFetchCategories,
      }}
    >
      {children}
    </MealContext.Provider>
  );
};

// Custom Hook
export const useMealContext = () => useContext(MealContext);
