import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';

const SideBar = () => {
  const [popularBlogs, setPopularBlogs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/blogs")
      .then(res => res.json())
      .then(data => setPopularBlogs(data.slice(0, 15)));
  }, []);

  return (
    <div>
      {/* Latest Blogs */}
      <div>
        <h3 className='text-xl font-bold text-gray-800 px-4 mb-4'>Latest Blogs</h3>
        <div>
          {popularBlogs.slice(0, 5).map(blog => (
            <div
              key={blog.id}
              className='my-5 px-4 pb-4 border-b border-gray-200 hover:bg-[#F3F5F1] transition duration-300 rounded-lg'
            >
              <h4 className='font-medium text-gray-900 text-sm mb-2 leading-snug'>
                {blog.title}
              </h4>
              <Link
                to="/"
                className='text-sm font-medium text-[#1A3C34] hover:text-[#4C8F5B] inline-flex items-center transition-colors duration-200'
              >
                Read more
                <FaArrowRight className='ml-2 mt-[2px]' />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Blogs */}
      <div>
        <h3 className='text-xl font-bold text-gray-800 px-4 mt-20 mb-4'>Popular Blogs</h3>
        <div>
          {popularBlogs.slice(6, 10).map(blog => (
            <div
              key={blog.id}
              className='my-5 px-4 pb-4 border-b border-gray-200 hover:bg-[#F3F5F1] transition duration-300 rounded-lg'
            >
              <h4 className='font-medium text-gray-900 text-sm mb-2 leading-snug'>
                {blog.title}
              </h4>
              <Link
                to="/"
                className='text-sm font-medium text-[#1A3C34] hover:text-[#4C8F5B] inline-flex items-center transition-colors duration-200'
              >
                Read more
                <FaArrowRight className='ml-2 mt-[2px]' />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SideBar;
