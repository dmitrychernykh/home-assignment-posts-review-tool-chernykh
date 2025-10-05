import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
} from '../constants/pagination';
import { useFiltersContext } from '../providers/FiltersProvider';

import { Select } from './ui/Select';
import '../styles/components/pagination.css';

interface PaginationProps {
  total: number;
}

export default function Pagination({ total }: PaginationProps) {
  const { filters, updateFilters } = useFiltersContext();

  const currentPage = filters.page || DEFAULT_PAGE;
  const pageSize = filters.size || DEFAULT_PAGE_SIZE;

  const totalPages = Math.ceil(total / pageSize);
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, total);

  const handlePageChange = (page: number) => {
    updateFilters({ page });
  };

  const handleSizeChange = (size: number) => {
    updateFilters({ size, page: 1 });
  };

  const pageSizeOptions = PAGE_SIZE_OPTIONS.map(size => ({
    value: size.toString(),
    label: size.toString(),
  }));

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  if (totalPages <= 1) {
    return (
      <div className='pagination'>
        <div className='pagination__info'>
          Showing {startItem}-{endItem} of {total} posts
        </div>
        <div className='pagination__size'>
          <Select
            size='small'
            value={pageSize.toString()}
            onChange={e => handleSizeChange(parseInt(e.target.value))}
            options={pageSizeOptions}
          />
        </div>
      </div>
    );
  }

  return (
    <div className='pagination'>
      <div className='pagination__info'>
        Showing {startItem}-{endItem} of {total} posts
      </div>

      <div className='pagination__controls'>
        <button
          className='pagination__button'
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            className={`pagination__button ${
              page === currentPage ? 'pagination__button--active' : ''
            } ${page === '...' ? 'pagination__button--ellipsis' : ''}`}
            onClick={() => typeof page === 'number' && handlePageChange(page)}
            disabled={page === '...'}
          >
            {page}
          </button>
        ))}

        <button
          className='pagination__button'
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      <div className='pagination__size'>
        <Select
          size='small'
          value={pageSize.toString()}
          onChange={e => handleSizeChange(parseInt(e.target.value))}
          options={pageSizeOptions}
        />
      </div>
    </div>
  );
}
