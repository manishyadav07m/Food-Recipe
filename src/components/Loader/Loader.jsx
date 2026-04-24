import React from 'react';

const Loader = () => {
  return (
    <div className='flex items-center justify-center py-20 w-full h-full min-h-[300px]'>
      <div className="relative">
        <div className="w-16 h-16 border-4 border-white/5 border-t-[#38bdf8] rounded-full animate-spin"></div>
        <div className="w-16 h-16 border-4 border-transparent border-b-[#38bdf8] opacity-50 rounded-full animate-spin absolute inset-0" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-[#38bdf8] rounded-full animate-pulse shadow-[0_0_10px_#38bdf8]"></div>
        </div>
      </div>
    </div>
  )
}

export default Loader;