import React, { useEffect } from 'react';
import { useMealContext } from '../../context/mealContext';
import MealList from '../../components/Meal/MealList';
import { useParams } from 'react-router-dom';
import { startFetchMealByCategory } from '../../actions/mealsActions';

const CategoryPage = () => {
  const { name } = useParams();
  const { categoryMeals, dispatch, categories } = useMealContext();
  let catDescription = "";

  if (categories) {
    categories.forEach(category => {
      if (category?.strCategory === name) catDescription = category?.strCategoryDescription;
    });
  }

  useEffect(() => {
    startFetchMealByCategory(dispatch, name);
  }, [name, dispatch]);

  return (
    <main className="py-16 text-gray-200">
      <div className="max-w-[1320px] mx-auto px-6 mb-8">
        <div className="glass-card p-8 md:p-12 border-white/5 rounded-3xl relative overflow-hidden flex flex-col items-start">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 blur-[80px] rounded-full pointer-events-none"></div>
          
          <h2 className="premium-text font-extrabold text-4xl md:text-5xl capitalize tracking-tight relative z-10">{name} Meals</h2>
          <p className="mt-4 text-lg font-light text-gray-400 leading-relaxed max-w-3xl relative z-10">{catDescription}</p>
        </div>
      </div>

      {categoryMeals?.length ? <MealList meals={categoryMeals} /> : null}
    </main>
  );
};

export default CategoryPage;
