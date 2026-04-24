import React from 'react';
import { useMealContext } from '../../context/mealContext';
import Loader from "../../components/Loader/Loader";
import CategoryList from "../../components/Category/CategoryList";
import NotFound from "../../components/NotFound/NotFound";
import MealList from "../../components/Meal/MealList";
import FeaturedCarousel from "../../components/Carousel/FeaturedCarousel";

const HomePage = () => {
  const {categories, meals, categoryLoading, mealsLoading} = useMealContext();

  return (
    <main className='overflow-x-hidden min-h-screen text-gray-200'>
      {/* Featured Spotlight Carousel ALWAYS VISIBLE */}
      <FeaturedCarousel meals={mealsLoading ? null : meals} />
      
      {/* Categories Grid */}
      { (categoryLoading) ? <Loader /> : <CategoryList categories={categories} /> }
      
      {/* All Meals / Discovery Feed */}
      <div className="bg-[#09090b]/50 border-t border-white/5 pt-6 pb-20 mt-10">
         { (mealsLoading) ? <Loader /> : (meals === null) ? "" : (meals?.length) ? <MealList meals={meals.slice(5)} /> : "" }
      </div>
    </main>
  )
}

export default HomePage;
