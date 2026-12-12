import { useMemo, useState } from 'react';

export function usePagination<T>(items: T[], perPage = 6) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const safePage = Math.min(page, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * perPage;
    return items.slice(start, start + perPage);
  }, [items, safePage, perPage]);

  const startIndex = items.length === 0 ? 0 : (safePage - 1) * perPage + 1;
  const endIndex = Math.min(items.length, safePage * perPage);

  return {
    page: safePage,
    setPage,
    totalPages,
    paginatedItems,
    totalItems: items.length,
    startIndex,
    endIndex,
  };
}
