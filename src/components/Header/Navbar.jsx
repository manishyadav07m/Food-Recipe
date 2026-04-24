import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { ChefHat } from "lucide-react";
import { IoMdMenu } from "react-icons/io";
import { useSidebarContext } from '../../context/sidebarContext';

const Navbar = () => {
  const { openSidebar } = useSidebarContext();
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    const offset = window.scrollY;
    setScrolled(offset > 60);
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${scrolled ? 'fixed top-0 left-0 w-full bg-[#09090b]/80 backdrop-blur-xl border-b border-white/5 shadow-sm' : 'absolute top-0 left-0 w-full bg-transparent border-b border-transparent'} h-[75px] z-[999] transition-all duration-500 py-4`}>
      <div className='max-w-7xl mx-auto w-full px-6 lg:px-8'>
        <div className='flex items-center justify-between h-full'>
          <Link to="/" className='flex items-center space-x-3 group'>
            <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
              <ChefHat className="h-6 w-6 text-primary" />
            </div>
            <span className='font-bold text-xl premium-text tracking-tight'>KitchenBase</span>
          </Link>

          <div className="flex items-center space-x-8">
            <Link to="/favorites" className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300">
              Favorites
            </Link>
            <button
              type="button"
              className='text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg'
              onClick={openSidebar}
            >
              <IoMdMenu size={26} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
