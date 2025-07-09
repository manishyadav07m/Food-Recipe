import React from 'react';
import { Link } from 'react-router-dom';

const MealList = ({ meals }) => {
  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-[1320px] mx-auto px-8">
        <div className="uppercase mb-12 font-bold tracking-[4px] text-2xl py-1 relative after:absolute after:top-full after:left-0 after:h-1 after:w-20 after:bg-orange-600">
          meals
        </div>
        <section className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {meals?.map(({ idMeal: id, strArea: area, strCategory: category, strMeal: meal, strMealThumb: thumbnail }) => (
            <Link
              to={`/meal/${id}`}
              key={id}
              className="bg-white rounded shadow-sm flex flex-col justify-center items-center overflow-hidden hover:shadow-md transition"
            >
              <div className="relative w-full">
                <img src={thumbnail} alt={meal} className="w-full h-40 object-cover border border-black/10 rounded-t" />
                <div className="absolute top-3 right-3 bg-white text-orange-600 text-sm font-semibold px-4 py-1 rounded-full shadow">
                  {category}
                </div>
              </div>
              <div className="p-3 w-full">
                <div className="text-sm text-gray-500 uppercase tracking-wider">{area}</div>
                <div className="font-semibold text-lg opacity-90">{meal}</div>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
};

export default MealList;
