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
      className={`fixed top-0 right-0 h-full w-full sm:w-[320px] bg-[#09090b]/95 backdrop-blur-3xl border-l border-white/10 z-[1000] p-8 shadow-2xl transform transition-transform duration-500 ease-out ${
        isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={closeSidebar}
        className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors duration-300 p-2 hover:bg-white/5 rounded-full"
      >
        <ImCancelCircle size={22} />
      </button>

      {/* Category Links */}
      <div className="mt-16">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Categories</h3>
        <ul className="space-y-2">
          {categories?.map(({ idCategory, strCategory }) => (
            <li key={idCategory}>
              <Link
                to={`/meal/category/${strCategory}`}
                className="block text-sm font-medium tracking-wide text-gray-300 hover:text-primary hover:bg-white/5 rounded-lg px-4 py-2.5 transition-all duration-200"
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
