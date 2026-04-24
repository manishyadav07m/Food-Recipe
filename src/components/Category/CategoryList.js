import React from 'react';
import { Link } from 'react-router-dom';

const CategoryList = ({ categories }) => {
  return (
    <div className="py-16 text-gray-200">
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="mb-10 flex items-center">
          <span className="w-2 h-8 bg-primary rounded-full mr-4"></span>
          <h2 className="font-bold tracking-tight text-3xl text-gray-100">Categories</h2>
        </div>

        <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {categories?.map((category) => {
            const { idCategory: id, strCategory: title, strCategoryThumb: thumbnail } = category;

            return (
              <Link
                to={`/meal/category/${title}`}
                key={id}
                className="glass-card group relative flex flex-col items-center justify-center overflow-hidden border-white/5 bg-white/[0.02]"
              >
                <div className="h-44 w-full relative flex items-center justify-center p-4">
                  <img
                    src={thumbnail}
                    alt={title}
                    className="w-full h-full object-contain filter brightness-90 group-hover:scale-110 group-hover:brightness-110 transition-all duration-500 ease-out drop-shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent opacity-60"></div>
                  
                  <div className="absolute bottom-4 left-0 w-full text-center">
                    <h3 className="text-gray-100 text-lg font-semibold tracking-wide group-hover:text-primary transition-colors duration-300 drop-shadow-md">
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
