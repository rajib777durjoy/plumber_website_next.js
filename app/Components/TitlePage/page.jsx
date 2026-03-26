import React from 'react';

const TitlePage = ({ title, Subtitle }) => {
  return (
    <div className="w-full px-4 text-center ">
      {/* Title */}
      <h1 className="text-3xl  font-bold text-white/70 text-center leading-tight">
        {title}
      </h1>

      {/* Subtitle */}
      <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 max-w-xl mx-auto md:mx-0">
        {Subtitle}
      </p>

      {/* Button */}
      <div className="mt-6">
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 transition duration-300 text-white font-semibold rounded-lg shadow-md">
          Book Now
        </button>
      </div>

    </div>
  );
};

export default TitlePage;