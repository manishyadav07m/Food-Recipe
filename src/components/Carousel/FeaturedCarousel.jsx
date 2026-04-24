import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs';

const defaultFeatured = [
  { idMeal: "52977", strMeal: "Corba", strCategory: "Side", strArea: "Turkish", strMealThumb: "https://www.themealdb.com/images/media/meals/58oia61564916529.jpg" },
  { idMeal: "53060", strMeal: "Burek", strCategory: "Side", strArea: "Croatian", strMealThumb: "https://www.themealdb.com/images/media/meals/tkxquw1628771028.jpg" },
  { idMeal: "52785", strMeal: "Dal Makhani", strCategory: "Vegetarian", strArea: "Indian", strMealThumb: "https://www.themealdb.com/images/media/meals/xr0n4r1576788363.jpg" },
  { idMeal: "52804", strMeal: "Poutine", strCategory: "Miscellaneous", strArea: "Canadian", strMealThumb: "https://www.themealdb.com/images/media/meals/uuyrrx1487327597.jpg" },
  { idMeal: "52844", strMeal: "Lasagne", strCategory: "Pasta", strArea: "Italian", strMealThumb: "https://www.themealdb.com/images/media/meals/wtsvxx1511296896.jpg" }
];

const FeaturedCarousel = ({ meals }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Focus on 5 randomly picked (or just first 5) meals to feature, with robust fallback
  const featured = (meals && meals.length >= 4) ? meals.slice(0, 5) : defaultFeatured;

  useEffect(() => {
    if (featured.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex >= featured.length - 1 ? 0 : prevIndex + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [featured.length]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex >= featured.length - 1 ? 0 : prevIndex + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex <= 0 ? featured.length - 1 : prevIndex - 1));
  };

  if (featured.length === 0) return null;

  return (
    <div className="relative w-full max-w-[1320px] mx-auto px-6 py-8">
      <div className="mb-6 flex items-center">
         <span className="w-2 h-8 bg-[#38bdf8] rounded-full mr-4"></span>
         <h2 className="font-bold tracking-tight text-3xl text-gray-100">Featured Protocols</h2>
      </div>

      <div className="relative h-[450px] md:h-[600px] w-full overflow-hidden rounded-3xl group border border-white/5 shadow-2xl">
        {featured.map((meal, index) => (
          <div
            key={meal.idMeal}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-full object-cover filter brightness-[0.6] bg-[#09090b] transform group-hover:scale-105 transition-transform duration-[10000ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col items-start transform transition-all duration-1000 ease-out">
              <span className="bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20 px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold mb-6 backdrop-blur-md shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                Spotlight
              </span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight drop-shadow-lg max-w-3xl leading-tight">
                {meal.strMeal}
              </h2>
              <div className="flex items-center space-x-6 mb-8 text-gray-400 font-light text-sm tracking-wide">
                 <span className="flex items-center">
                    Class: <strong className="text-gray-200 ml-2 font-medium">{meal.strCategory}</strong>
                 </span>
                 <span className="text-gray-600">•</span>
                 <span className="flex items-center">
                    Origin: <strong className="text-gray-200 ml-2 font-medium">{meal.strArea}</strong>
                 </span>
              </div>
              <Link to={`/meal/${meal.idMeal}`} className="bg-white hover:bg-gray-200 text-black px-10 py-3.5 rounded-full font-bold tracking-wide transition-all shadow-xl hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                Initialize Sequence
              </Link>
            </div>
          </div>
        ))}
        
        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 z-20 w-12 h-12 flex items-center justify-center bg-black/20 hover:bg-[#38bdf8]/20 backdrop-blur-md text-white hover:text-[#38bdf8] rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 border border-white/10 hover:border-[#38bdf8]/50 shadow-lg"
        >
          <BsArrowLeft size={22} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 z-20 w-12 h-12 flex items-center justify-center bg-black/20 hover:bg-[#38bdf8]/20 backdrop-blur-md text-white hover:text-[#38bdf8] rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 border border-white/10 hover:border-[#38bdf8]/50 shadow-lg"
        >
          <BsArrowRight size={22} />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-8 right-8 z-20 flex space-x-3">
          {featured.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 transition-all duration-500 rounded-full ${
                idx === currentIndex ? 'w-10 bg-[#38bdf8] shadow-[0_0_10px_rgba(56,189,248,0.5)]' : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedCarousel;
