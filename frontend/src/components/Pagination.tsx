import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useUserStore } from '../store/userStore';
import type { PaginationMeta } from '../types/user.types';
import './Pagination.css';

interface PaginationProps {
  pagination: PaginationMeta;
}

export const Pagination = ({ pagination }: PaginationProps) => {
  const { currentPage, pageLimit, setCurrentPage, setPageLimit } = useUserStore();
  const { total, totalPages, hasNextPage, hasPreviousPage } = pagination;

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="pagination-container">
      <div className="pagination-info">
        <span>
          Showing <strong>{(currentPage - 1) * pageLimit + 1}</strong> to{' '}
          <strong>{Math.min(currentPage * pageLimit, total)}</strong> of <strong>{total}</strong> users
        </span>
      </div>

      <div className="pagination-controls">
        <button
          className="page-btn nav-btn"
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={!hasPreviousPage}
          aria-label="Previous page"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="page-numbers">
          {getPageNumbers().map((page, index) =>
            typeof page === 'number' ? (
              <button
                key={page}
                className={`page-btn ${page === currentPage ? 'active' : ''}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ) : (
              <span key={`ellipsis-${index}`} className="ellipsis">
                {page}
              </span>
            )
          )}
        </div>

        <button
          className="page-btn nav-btn"
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={!hasNextPage}
          aria-label="Next page"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="page-size-selector">
        <label htmlFor="pageSize">Per page:</label>
        <select
          id="pageSize"
          value={pageLimit}
          onChange={(e) => setPageLimit(Number(e.target.value))}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
      </div>
    </div>
  );
};
