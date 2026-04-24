import React from 'react';
import { FaUtensilSpoon } from "react-icons/fa";
import { AiFillHome, AiFillHeart, AiOutlineHeart, AiOutlineCheckSquare } from "react-icons/ai";
import { Link } from "react-router-dom";
import { BiChevronsRight } from "react-icons/bi";
import { useFavoritesContext } from '../../context/favoritesContext';

const MealSingle = ({ meal }) => {
  const tags = meal?.tags?.split(',');
  let instructions = meal?.instructions?.split('\r\n')?.filter(item => item.length > 1);
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavoritesContext();
  
  const isFav = isFavorite(meal?.id);

  const toggleFavorite = () => {
    if (isFav) {
      removeFromFavorites(meal?.id);
    } else {
      addToFavorites({
        idMeal: meal?.id,
        strMeal: meal?.title,
        strMealThumb: meal?.thumbnail,
        strCategory: meal?.category,
        strArea: meal?.area
      });
    }
  };

  return (
    <div className="py-20 text-gray-200">
      <div className="max-w-[1320px] mx-auto px-8">
        {/* Breadcrumb */}
        <div className="glass-card px-6 py-4 mb-10 flex items-center justify-between border-y-0 border-r-0 border-l-[3px] border-l-primary">
          <ul className="flex items-center space-x-3 text-sm font-medium text-gray-400">
            <li>
              <Link to="/" className="flex items-center hover:text-white transition-colors"><AiFillHome size={20} /></Link>
            </li>
            <li><BiChevronsRight size={20} /></li>
            <li className="text-gray-100">{meal?.title}</li>
          </ul>
          <button 
            onClick={toggleFavorite}
            className="flex items-center space-x-2 text-sm uppercase tracking-wider font-semibold text-gray-300 hover:text-primary transition-all border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] px-5 py-2.5 rounded-full"
          >
            <span>{isFav ? 'Favorited' : 'Favorite'}</span>
            {isFav ? <AiFillHeart size={18} className="text-rose-500" /> : <AiOutlineHeart size={18} />}
          </button>
        </div>

        {/* Title */}
        <div className="mb-10 flex items-center">
          <span className="w-2 h-8 bg-primary rounded-full mr-4"></span>
          <h2 className="font-bold tracking-tight text-3xl text-gray-100">Protocol Details</h2>
        </div>

        {/* Meal Details Section */}
        <section className="glass-card p-6 sm:p-10 md:p-12 relative overflow-hidden">
          {/* Subtle Glow Behind Section */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="grid gap-12 lg:grid-cols-2 relative z-10">
            {/* Image */}
            <div className="min-h-[420px] border border-white/5 rounded-3xl overflow-hidden shadow-2xl relative">
              <img src={meal?.thumbnail} alt={meal?.title} className="object-cover w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Details */}
            <div>
              <h3 className="premium-text text-3xl md:text-4xl font-extrabold tracking-tight pb-5 mb-6 border-b border-white/5">{meal?.title}</h3>

              <div className="space-y-5 py-4">
                <div className="flex items-center text-sm">
                  <span className="font-semibold w-24 text-gray-500 uppercase tracking-wider text-xs">Class</span>
                  <span className="text-gray-200 font-medium">{meal?.category}</span>
                </div>

                <div className="flex items-center text-sm">
                  <span className="font-semibold w-24 text-gray-500 uppercase tracking-wider text-xs">Source</span>
                  <a href={meal.source} className="text-gray-300 hover:text-white underline decoration-white/20 hover:decoration-white transition-all truncate max-w-xs">
                    {meal.source ? meal.source.substring(0, 40) + "..." : "Unknown"}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-semibold text-gray-500 uppercase tracking-wider text-xs mt-1">Tags</span>
                  <ul className="flex flex-wrap gap-2">
                    {tags?.map((tag, idx) => (
                      <li key={idx} className="px-3 py-1 bg-white/[0.03] border border-white/5 text-gray-300 rounded-full text-xs font-medium tracking-wide">{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="glass-card bg-black/20 p-6 mt-8 rounded-2xl border border-white/[0.05] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-primary/5 blur-[80px]"></div>
                <h6 className="font-bold mb-5 uppercase tracking-widest text-primary text-xs relative z-10">Requirements</h6>
                
                {/* Unified Ingredients and Measurements */}
                <div className="space-y-3 relative z-10">
                  {meal?.ingredients?.map((ingredient, idx) => {
                    const measure = meal?.measures?.[idx];
                    if (!ingredient || !ingredient.trim()) return null;
                    return (
                      <div key={idx} className="flex items-start justify-between border-b border-white/[0.05] pb-3 last:border-0 last:pb-0">
                        <div className="flex items-center space-x-3">
                          <span className="text-primary/70 mt-0.5"><FaUtensilSpoon size={14} /></span>
                          <span className="capitalize text-gray-200 font-medium tracking-wide text-sm">{ingredient}</span>
                        </div>
                        <span className="text-gray-400 text-sm font-light">{measure}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Body Section */}
          <div className="mt-16 relative z-10">
            {/* Instructions Timeline */}
            <div className="mt-8">
              <h6 className="font-bold mb-10 uppercase tracking-widest text-[#38bdf8] text-xs text-center md:text-left drop-shadow-sm">Execution Engine Sequence</h6>
              <div className="relative border-l border-white/10 ml-5 md:ml-6 space-y-12 pb-4">
                {instructions?.map((instruction, idx) => (
                  <div key={idx} className="relative pl-8 md:pl-12 group">
                    {/* Ring/Step Indicator */}
                    <div className="absolute -top-1 -left-[20px] w-10 h-10 rounded-full bg-[#09090b] border border-white/20 group-hover:border-[#38bdf8] flex items-center justify-center transition-all duration-300 shadow-[0_0_15px_rgba(56,189,248,0.1)] group-hover:shadow-[0_0_20px_rgba(56,189,248,0.3)] z-10">
                      <span className="text-[#38bdf8] font-bold text-sm tracking-tighter">0{idx + 1}</span>
                    </div>
                    {/* Step Content */}
                    <div className="glass-card bg-white/[0.02] p-6 md:p-8 border border-white/5 hover:border-white/10 group-hover:bg-white/[0.04] transition-all duration-500 rounded-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-[200px] h-full bg-gradient-to-l from-white/[0.02] to-transparent pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"></div>
                      <p className="text-gray-200 text-[15px] md:text-lg leading-relaxed font-light tracking-wide">{instruction}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MealSingle;
