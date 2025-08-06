import React from 'react';

const CategorySelection = ({ onSelectCategory, activeCategory, onSearch }) => {
  const categories = ["Startups", "Security", "AI", "Apps", "Tech"];

  return (
    <div className="px-4 mb-8">
      {/* Blog Title & Subtitle */}
      <div className="mt-5">
        <h2 className="text-2xl font-bold text-gray-900">Blog</h2>
        <p className="text-gray-600 max-w-2xl mt-2">
          Here we share the latest insights, trends, and news from AI to Security, Apps, and more.
        </p>
      </div>

      {/* Categories + Search */}
      <div className="flex flex-wrap lg:flex-nowrap items-center justify-between border-b-2 py-5 text-gray-900 font-semibold">
        {/* Category Buttons */}
        <div className="flex flex-wrap items-center space-x-4 lg:space-x-16">
          <button
            onClick={() => onSelectCategory(null)}
            className={`lg:ml-0 ${activeCategory ? "" : "active-button"}`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`${activeCategory === category ? "active-button" : ""}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Modern Search Input */}
        <div className="mt-4 lg:mt-0 w-full lg:w-1/3">
          <input
            type="text"
            placeholder="Search posts..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full px-5 py-2 border border-gray-300 rounded-full shadow-sm 
                       bg-gray-50 focus:bg-white focus:border-green-600 
                       focus:ring-2 focus:ring-green-600 transition-all duration-300"
          />
        </div>
      </div>
    </div>
  );
};

export default CategorySelection;
