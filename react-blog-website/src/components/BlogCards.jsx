import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser } from 'react-icons/fa6';

const BlogCards = ({ blogs, currentPage, selectedCategory, pageSize, searchTerm }) => {
  const filteredBlogs = blogs
    .filter((blog) =>
      (!selectedCategory || blog.category === selectedCategory) &&
      blog.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
      {filteredBlogs.map((blog) => (
        <Link
          key={blog.id}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border border-gray-200 flex flex-col min-h-[340px] sm:min-h-[365px]"
        >
          {/* Image Section */}
          <div className="w-full h-40 sm:h-48 overflow-hidden">
            <img
              src={blog.image}
              alt=""
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Content Section */}
          <div className="flex flex-col flex-grow p-4">
            <h3 className="text-sm sm:text-base font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-300 line-clamp-2 mb-2">
              {blog.title}
            </h3>

            <p className="text-gray-600 flex items-center text-xs sm:text-sm truncate mb-4">
              <FaUser className="mr-2 text-gray-500" /> {blog.author}
            </p>

            <div className="mt-auto">
              <p className="text-xs text-gray-400">Published: {blog.published_date}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default BlogCards;
