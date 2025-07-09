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
    <form className='flex items-center my-4' onSubmit={handleSearchResult}>
      <input
        type="text"
        placeholder='Search recipes here ...'
        onChange={handleSearchTerm}
        className='shadow-lg min-w-[300px] text-gray-700 text-base h-[55px] px-8 rounded-full mr-3 focus:outline-none'
      />
      <button
        type="submit"
        className='w-[55px] h-[55px] bg-orange-500 hover:bg-white rounded-full relative transition-all duration-300 flex items-center justify-center group'
      >
        <BsSearch className='text-white group-hover:text-orange-500 transition-all transform group-hover:scale-90' size={20} />
        <span className="absolute inset-0 border border-white rounded-full"></span>
      </button>
    </form>
  );
}

export default SearchForm;
