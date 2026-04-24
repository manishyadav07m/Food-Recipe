import React, { useState } from 'react';
import { BsSearch } from "react-icons/bs";
import { useMealContext } from '../../context/mealContext';
import { useNavigate } from 'react-router-dom';
import { startFetchMealsBySearch } from '../../actions/mealsActions';

const SearchForm = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const { dispatch } = useMealContext();

  const handleSearchTerm = (e) => {
    const value = e.target.value;
    if (value.replace(/[^\w\s]/gi, "").length !== 0) {
      setSearchTerm(value);
      setErrorMsg("");
    } else {
      setErrorMsg("Invalid search term ...");
    }
  }

  const handleSearchResult = (e) => {
    e.preventDefault();
    navigate("/");
    startFetchMealsBySearch(dispatch, searchTerm);
  }

  return (
    <form className='flex w-full items-center my-4' onSubmit={handleSearchResult}>
      <input
        type="text"
        placeholder='Search recipes...'
        onChange={handleSearchTerm}
        className='bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-inner text-gray-200 placeholder-gray-500 text-sm md:text-base w-full h-[55px] px-6 rounded-l-2xl focus:outline-none focus:border-primary/50 focus:bg-white/[0.05] transition-all duration-300'
      />
      <button
        type="submit"
        className='h-[55px] px-6 bg-white/[0.05] border border-l-0 border-white/10 hover:border-primary/50 hover:text-primary rounded-r-2xl transition-all duration-300 flex items-center justify-center group'
      >
        <BsSearch className='text-gray-400 group-hover:text-primary transition-colors' size={20} />
      </button>
    </form>
  );
}

export default SearchForm;
