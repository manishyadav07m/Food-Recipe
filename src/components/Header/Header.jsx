import React from 'react';
import Navbar from "./Navbar";
import SearchForm from "./SearchForm";

const Header = () => {
  return (
    <header className="relative w-full border-b border-white/5">
      <Navbar />
      <div
        className="relative flex items-center justify-center text-center h-[550px] md:h-[650px] overflow-hidden"
      >
        {/* Background Image that looks like search is written on it */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543353071-087092ec393a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center bg-no-repeat opacity-40 mix-blend-lighten"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/60 via-[#09090b]/80 to-[#09090b]"></div>

        <div className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center">
          <h1 className="premium-text text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-sm">Cuisine Intelligence</h1>
          <p className="text-gray-400 mt-6 md:text-lg max-w-2xl text-center font-light leading-relaxed">Personalize your culinary experience with smart discovery and curated meal protocols.</p>
          <div className="mt-10 w-full max-w-xl">
            <SearchForm />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
