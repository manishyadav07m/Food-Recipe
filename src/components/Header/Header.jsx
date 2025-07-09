import React from 'react';
import Navbar from "./Navbar";
import SearchForm from "./SearchForm";

const Header = () => {
  return (
    <header>
      <Navbar />
      <div
        className="flex items-center justify-center flex-col text-center h-[700px] bg-gradient-to-b from-black/60 to-black/70 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80')"  }}
      >
        <SearchForm />
        <h1 className="text-white text-2xl mt-6 tracking-wider">What are your favorite cuisines?</h1>
        <p className="uppercase text-white my-3 tracking-wide text-sm">personalize your experience</p>
      </div>
    </header>
  );
};

export default Header;
