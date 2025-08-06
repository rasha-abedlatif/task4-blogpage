import React from 'react';
import { motion } from 'framer-motion';

const Pagination = ({ onPageChange, currentPage, blogs, pageSize }) => {
  const totalPages = Math.ceil(blogs.length / pageSize);

  const renderPaginationLinks = () => {
    return Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
      <motion.li
        key={pageNumber}
        className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all duration-200`}
        style={{
          backgroundColor: pageNumber === currentPage ? '#1A3C34' : '#F3F5F1',
          color: pageNumber === currentPage ? '#F3F5F1' : '#1A3C34',
          boxShadow: pageNumber === currentPage ? '0 2px 8px rgba(26, 60, 52, 0.5)' : 'none',
        }}
        onClick={() => onPageChange(pageNumber)}
        whileHover={{ scale: 1.1, boxShadow: '0 4px 12px rgba(76, 143, 91, 0.5)' }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {pageNumber}
      </motion.li>
    ));
  };

  return (
    <ul className="pagination my-8 gap-3 flex-wrap flex">
      {/* Previous */}
      <motion.li
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
        className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer"
        style={{
          backgroundColor: currentPage === 1 ? '#9FC49F' : '#4C8F5B',
          color: currentPage === 1 ? '#7BAE82' : '#F3F5F1',
          cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
          boxShadow: currentPage === 1 ? 'none' : '0 2px 8px rgba(76, 143, 91, 0.5)',
          userSelect: 'none',
        }}
        whileHover={currentPage !== 1 ? { scale: 1.05, boxShadow: '0 4px 12px rgba(76, 143, 91, 0.5)' } : {}}
        whileTap={currentPage !== 1 ? { scale: 0.95 } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        Prev
      </motion.li>

      {/* Page Numbers */}
      {renderPaginationLinks()}

      {/* Next */}
      <motion.li
        onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
        className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer"
        style={{
          backgroundColor: currentPage === totalPages ? '#9FC49F' : '#4C8F5B',
          color: currentPage === totalPages ? '#7BAE82' : '#F3F5F1',
          cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
          boxShadow: currentPage === totalPages ? 'none' : '0 2px 8px rgba(76, 143, 91, 0.5)',
          userSelect: 'none',
        }}
        whileHover={currentPage !== totalPages ? { scale: 1.05, boxShadow: '0 4px 12px rgba(76, 143, 91, 0.5)' } : {}}
        whileTap={currentPage !== totalPages ? { scale: 0.95 } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        Next
      </motion.li>
    </ul>
  );
};

export default Pagination;
