import React from 'react';
import { useSidebarContext } from '../../context/sidebarContext';
import { useMealContext } from '../../context/mealContext';
import { ImCancelCircle } from 'react-icons/im';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const { isSidebarOpen, closeSidebar } = useSidebarContext();
  const { categories } = useMealContext();

  return (
    <nav
      className={`fixed top-0 right-0 h-full w-full sm:w-[280px] bg-white z-[1000] p-6 shadow-xl transform transition-transform duration-300 ease-in-out ${
        isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={closeSidebar}
        className="absolute top-4 right-4 text-orange-600 hover:text-gray-800 transition-colors duration-300"
      >
        <ImCancelCircle size={24} />
      </button>

      {/* Category Links */}
      <div className="mt-16">
        <ul className="space-y-3">
          {categories?.map(({ idCategory, strCategory }) => (
            <li key={idCategory} className="border-b border-black/10 pb-1">
              <Link
                to={`/meal/category/${strCategory}`}
                className="block text-sm tracking-wide opacity-90 hover:text-orange-600 transition-colors duration-300"
                onClick={closeSidebar}
              >
                {strCategory}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Sidebar;
