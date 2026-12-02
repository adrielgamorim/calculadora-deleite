import { useState, useMemo } from "react";
import { normalizeName } from "@domain/catalog";

/**
 * Custom hook to filter data based on a search term.
 * 
 * @param data - Array of data to be filtered
 * @param searchFields - Array with the names of fields that should be searched
 * @returns Object containing the search term, function to change the term and filtered data
 * 
 * @example
 * const { searchTerm, setSearchTerm, filteredData } = useSearch(
 *   ingredients,
 *   ['name', 'unit']
 * );
 */
export function useSearch<T>(
  data: T[],
  searchFields: (keyof T)[]
) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = useMemo(() => {
    // Case and accent insensitive: "acucar" finds "Açúcar"
    const term = normalizeName(searchTerm);
    if (!term) {
      return data;
    }

    return data.filter((item) =>
      searchFields.some((field) => {
        const value = item[field];
        
        if (value === null || value === undefined) {
          return false;
        }

        return normalizeName(String(value)).includes(term);
      })
    );
  }, [data, searchTerm, searchFields]);

  return {
    searchTerm,
    setSearchTerm,
    filteredData,
  };
}
