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
    <main className="py-12">
      <div className="max-w-[1320px] mx-auto px-4">
        <div className="bg-black/5 border border-orange-600 px-6 py-6 rounded">
          <h2 className="text-black font-extrabold text-2xl capitalize">{name}</h2>
          <p className="mt-3 text-lg opacity-70">{catDescription}</p>
        </div>
      </div>

      {categoryMeals?.length ? <MealList meals={categoryMeals} /> : null}
    </main>
  );
};

export default CategoryPage;
