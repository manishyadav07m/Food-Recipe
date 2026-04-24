import React from 'react';
import { Link } from 'react-router-dom';
import { useFavoritesContext } from '../../context/favoritesContext';
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai';

const MealList = ({ meals }) => {
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavoritesContext();
  
  const toggleFavorite = (e, mealData) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite(mealData.idMeal)) {
      removeFromFavorites(mealData.idMeal);
    } else {
      addToFavorites(mealData);
    }
  };

  return (
    <div className="py-16 text-gray-200">
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="mb-10 flex items-center">
          <span className="w-2 h-8 bg-primary rounded-full mr-4"></span>
          <h2 className="font-bold tracking-tight text-3xl text-gray-100">Meals</h2>
        </div>
        <section className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {meals?.map((mealData) => {
            const { idMeal: id, strArea: area, strCategory: category, strMeal: meal, strMealThumb: thumbnail } = mealData;
            const isFav = isFavorite(id);
            return (
            <Link
              to={`/meal/${id}`}
              key={id}
              className="glass-card group flex flex-col overflow-hidden relative border-white/5 hover:border-primary/30"
            >
              <div className="relative w-full overflow-hidden">
                <img src={thumbnail} alt={meal} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-[#09090b]/30 opacity-70 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md border border-white/10 text-xs font-semibold tracking-wide text-white px-3 py-1.5 rounded-full shadow-sm">
                  {category}
                </div>
                <button 
                  onClick={(e) => toggleFavorite(e, mealData)}
                  className="absolute top-4 right-4 p-2.5 bg-black/50 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/20 transition-all shadow-sm z-10 hover:scale-110"
                >
                  {isFav ? <AiFillHeart size={18} className="text-rose-500 drop-shadow-sm" /> : <AiOutlineHeart size={18} className="text-white" />}
                </button>
              </div>
              <div className="p-5 w-full flex flex-col flex-grow bg-white/[0.02] group-hover:bg-white/[0.04] transition-colors relative z-10">
                <div className="text-xs font-bold uppercase tracking-widest text-primary mb-2 line-clamp-1">{area}</div>
                <h3 className="font-extrabold text-lg text-white group-hover:text-primary transition-colors leading-tight line-clamp-2">{meal}</h3>
              </div>
            </Link>
          )})}
        </section>
      </div>
    </div>
  );
};

export default MealList;
