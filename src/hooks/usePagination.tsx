import { useState, useMemo } from "react";
import { readPreference, writePreference } from "@helpers/preferences";

/** Page sizes offered by the Pagination component (and accepted from storage) */
export const DEFAULT_PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

export interface PaginationOptions {
  initialPage?: number;
  initialPageSize?: number;
  /** When set, the chosen page size is remembered in this browser (localStorage) */
  storageKey?: string;
  /** Allowed page sizes; a stored size outside this list is ignored */
  pageSizeOptions?: number[];
  /** When this value changes (e.g. the search text or filters), go back to page 1 */
  resetKey?: string;
}

export interface PaginationResult<T> {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
  paginatedData: T[];
  goToPage: (page: number) => void;
  nextPage: () => void;
  previousPage: () => void;
  setPageSize: (size: number) => void;
  canGoNext: boolean;
  canGoPrevious: boolean;
}

/**
 * Custom hook to handle pagination logic for data arrays.
 * 
 * @param data - Array of data to be paginated
 * @param options - Optional configuration (initialPage, initialPageSize)
 * @returns Object containing pagination state and controls
 * 
 * @example
 * const {
 *   paginatedData,
 *   currentPage,
 *   totalPages,
 *   nextPage,
 *   previousPage,
 *   goToPage,
 *   setPageSize
 * } = usePagination(ingredients, { initialPageSize: 25 });
 */
export function usePagination<T>(
  data: T[],
  options: PaginationOptions = {}
): PaginationResult<T> {
  const { initialPage = 1, initialPageSize = 10, storageKey, pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS, resetKey } = options;

  const [requestedPage, setCurrentPage] = useState(initialPage);
  const [pageSize, setPageSizeState] = useState(() =>
    storageKey
      ? readPreference(storageKey, initialPageSize, (v): v is number => typeof v === "number" && pageSizeOptions.includes(v))
      : initialPageSize
  );

  // A new search/filter starts over from page 1 (state adjusted during render, as React recommends)
  const [prevResetKey, setPrevResetKey] = useState(resetKey);
  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    setCurrentPage(1);
  }

  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  // When the list shrinks (deleted or filtered items), stay on the last existing page, and
  // remember it, so the old page doesn't come back when items are added again
  const currentPage = Math.max(1, Math.min(requestedPage, totalPages));
  if (totalPages > 0 && requestedPage > totalPages) {
    setCurrentPage(totalPages);
  }

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return data.slice(startIndex, endIndex);
  }, [data, currentPage, pageSize]);

  const goToPage = (page: number) => {
    const validPage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(validPage);
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const setPageSize = (size: number) => {
    setPageSizeState(size);
    if (storageKey) writePreference(storageKey, size);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  return {
    currentPage,
    pageSize,
    totalPages,
    totalItems,
    paginatedData,
    goToPage,
    nextPage,
    previousPage,
    setPageSize,
    canGoNext: currentPage < totalPages,
    canGoPrevious: currentPage > 1,
  };
}
