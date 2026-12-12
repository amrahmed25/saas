import { formatArabicNumber } from '@/utils/formatters';

interface PaginationProps {
  page: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  page,
  totalPages,
  startIndex,
  endIndex,
  totalItems,
  onPageChange,
}: PaginationProps) {
  if (totalItems === 0) return null;

  return (
    <div className="pagination-bar">
      <span>
        عرض {formatArabicNumber(startIndex)}–{formatArabicNumber(endIndex)} من{' '}
        {formatArabicNumber(totalItems)}
      </span>
      <div className="pagination-pages" role="navigation" aria-label="ترقيم الصفحات">
        {Array.from({ length: totalPages }, (_, index) => {
          const pageNumber = index + 1;
          const active = pageNumber === page;
          return (
            <button
              key={pageNumber}
              type="button"
              className={`page-btn ${active ? 'on' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onPageChange(pageNumber)}
            >
              {formatArabicNumber(pageNumber)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
