import React from 'react';
import { FaUtensilSpoon } from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";
import { Link } from "react-router-dom";
import { BiChevronsRight } from "react-icons/bi";
import { AiOutlineCheckSquare } from 'react-icons/ai';

const MealSingle = ({ meal }) => {
  const tags = meal?.tags?.split(',');
  let instructions = meal?.instructions?.split('\r\n')?.filter(item => item.length > 1);

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-[1320px] mx-auto px-8">
        {/* Breadcrumb */}
        <div className="bg-orange-600 text-white shadow px-4 py-2 mb-8">
          <ul className="flex items-center space-x-3 text-sm uppercase tracking-wide">
            <li>
              <Link to="/" className="flex items-center"><AiFillHome size={22} /></Link>
            </li>
            <li><BiChevronsRight size={23} /></li>
            <li>{meal?.title}</li>
          </ul>
        </div>

        {/* Title */}
        <div className="uppercase mb-12 font-bold tracking-[4px] text-2xl py-1 relative after:absolute after:top-full after:left-0 after:h-1 after:w-20 after:bg-orange-600">
          Meal Details
        </div>

        {/* Meal Details Section */}
        <section className="bg-white shadow p-6 sm:p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Image */}
            <div className="min-h-[420px] border border-black/10 overflow-hidden">
              <img src={meal?.thumbnail} alt={meal?.title} className="object-cover w-full h-full" />
            </div>

            {/* Details */}
            <div>
              <h3 className="text-orange-600 text-2xl border-b border-orange-600 py-3">{meal?.title}</h3>

              <div className="space-y-4 py-6">
                <div className="flex items-center text-sm uppercase tracking-wide">
                  <span className="font-bold mr-2">Category:</span>
                  <span>{meal?.category}</span>
                </div>

                <div className="flex items-center text-sm">
                  <span className="font-bold mr-2">Source:</span>
                  <a href={meal.source} className="hover:text-orange-600 truncate max-w-xs">
                    {meal.source ? meal.source.substring(0, 40) + "..." : "Not found"}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <h6 className="font-semibold">Tags:</h6>
                  <ul className="flex flex-wrap gap-2">
                    {tags?.map((tag, idx) => (
                      <li key={idx} className="px-2 py-1 text-orange-600 border border-orange-600 rounded text-xs">{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-orange-600 text-white p-4 rounded-md">
                <h6 className="font-semibold mb-2">Ingredients</h6>
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {meal?.ingredients?.map((ingredient, idx) => (
                    <li key={idx} className="flex items-center text-sm font-medium">
                      <span className="bg-teal-700 text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 text-xs">
                        {idx + 1}
                      </span>
                      <span className="capitalize">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Body Section */}
          <div className="mt-12">
            {/* Measures */}
            <div className="mb-10">
              <h6 className="font-semibold mb-3">Measure:</h6>
              <ul className="grid grid-cols-2 gap-3 bg-gray-50 p-4 border border-black/10 rounded-md">
                {meal?.measures?.map((measure, idx) => (
                  <li key={idx} className="flex items-center text-sm">
                    <span className="text-orange-600 mr-2"><FaUtensilSpoon /></span>
                    <span className="opacity-90 font-medium">{measure}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructions */}
            <div>
              <h6 className="font-semibold mb-3">Instructions:</h6>
              <ul className="space-y-4">
                {instructions?.map((instruction, idx) => (
                  <li key={idx} className="grid grid-cols-[28px_1fr] items-start text-sm">
                    <AiOutlineCheckSquare size={18} className="text-orange-600 mt-[3px]" />
                    <span className="opacity-90">{instruction}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MealSingle;
