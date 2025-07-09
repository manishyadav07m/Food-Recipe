import React from 'react';
import { Link } from 'react-router-dom';

const CategoryList = ({ categories }) => {
  return (
    <div className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="uppercase mb-12 font-bold tracking-[4px] text-2xl py-1 relative after:content-[''] after:absolute after:top-full after:left-0 after:h-1 after:w-20 after:bg-orange-500">
          Categories
        </h2>

        <section
          className="
            grid gap-y-6 justify-center
            sm:grid-cols-2 sm:gap-x-6
            md:grid-cols-3
            lg:grid-cols-4
            xl:grid-cols-5
          "
        >
          {categories?.map((category) => {
            const { idCategory: id, strCategory: title, strCategoryThumb: thumbnail } = category;

            return (
              <Link
                to={`/meal/category/${title}`}
                key={id}
                className="
                  bg-white relative mx-auto my-3 shadow-md rounded
                  flex items-center justify-center
                  transition-transform duration-300 hover:scale-95
                "
              >
                <div className="h-[150px] w-full relative flex items-center justify-center overflow-hidden">
                  <img
                    src={thumbnail}
                    alt={title}
                    className="p-3 transition-transform duration-300 ease-in-out hover:scale-105"
                  />
                  <div
                    className="
                      absolute top-1.5 right-1.5 px-2 py-[2px] rounded shadow-md bg-orange-500 transition-all duration-300 opacity-100
                    "
                  >
                    <h3 className="text-white text-[11px] font-semibold tracking-wider uppercase">
                      {title}
                    </h3>
                  </div>
                </div>
              </Link>
            );
          })}
        </section>
      </div>
    </div>
  );
};

export default CategoryList;
