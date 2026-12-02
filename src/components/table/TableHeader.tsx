import { IoArrowDown, IoArrowUp } from 'react-icons/io5';
import { StyledTableHeader, SortIcon, SortButton } from './TableHeader.styled';

export interface Column<T = unknown> {
  key?: keyof T;
  label: string;
  sortable?: boolean;
}

interface TableHeaderProps<T> {
  column: Column<T>;
  sortColumn: keyof T | null;
  sortDirection: 'ascending' | 'descending';
  onSort: (column: keyof T) => void;
  width?: string;
}

export function TableHeader<T>({ 
  column, 
  sortColumn, 
  sortDirection, 
  onSort,
  width
}: TableHeaderProps<T>) {
  const isCurrentSort = sortColumn === column.key;
  const isSortable = column.sortable !== false;

  function handleClick() {
    if (!isSortable) return;
    onSort(column.key!);
  }

  return (
    <StyledTableHeader
      onClick={handleClick}
      $isSortable={isSortable}
      $width={width}
      scope="col"
      aria-sort={isSortable ? (isCurrentSort ? sortDirection : 'none') : undefined}
    >
      {isSortable ? (
        // A real button: reachable with Tab and activated with Enter/Space
        <SortButton type="button" onClick={e => { e.stopPropagation(); handleClick(); }}>
          {column.label}
        </SortButton>
      ) : (
        <span>{column.label}</span>
      )}
      {isSortable && isCurrentSort && (
        <SortIcon $active={isCurrentSort}>
          {isCurrentSort && sortDirection === 'ascending' ? (
            <IoArrowUp size={16} />
          ) : (
            <IoArrowDown size={16} />
          )}
        </SortIcon>
      )}
    </StyledTableHeader>
  );
}