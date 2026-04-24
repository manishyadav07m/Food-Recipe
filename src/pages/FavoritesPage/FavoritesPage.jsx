import React from 'react';
import { useFavoritesContext } from '../../context/favoritesContext';
import MealList from '../../components/Meal/MealList';
import { Link } from 'react-router-dom';

const FavoritesPage = () => {
  const { favorites } = useFavoritesContext();

  return (
    <main className="main-content min-h-screen py-16">
      <div className="max-w-[1320px] mx-auto px-6 mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">Saved Protocols</h1>
        <p className="text-gray-400 text-lg leading-relaxed font-light">Your curated culinary collection.</p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] text-center px-6">
          <div className="glass-card p-12 border-white/5 rounded-3xl flex flex-col items-center max-w-lg w-full">
            <h2 className="text-2xl font-bold text-gray-100 mb-4">No Saved Protocols</h2>
            <p className="text-gray-400 mb-8 font-light">Your collection is currently empty. Browse the database to find protocols you'd like to save.</p>
            <Link to="/" className="btn-primary w-full text-center py-3 font-semibold">
              Browse Database
            </Link>
          </div>
        </div>
      ) : (
        <MealList meals={favorites} />
      )}
    </main>
  );
};

export default FavoritesPage;
