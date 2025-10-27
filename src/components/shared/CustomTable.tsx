'use client';

import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import EmptyState from '@/components/shared/EmptyState';

import {
  ColumnDef,
  PaginationState,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { Loader } from 'lucide-react';
import { Dispatch, Fragment, SetStateAction } from 'react';

export interface CustomTableProps<T> {
  data: T[];
  columns: Array<ColumnDef<T>>;
  isLoading: boolean;
  showPagination?: boolean;
  rowCount?: number;
  pagination?: PaginationState;
  setPagination?: Dispatch<SetStateAction<PaginationState>>;
}

const CustomTable = <T,>({
  data,
  columns,
  isLoading,
  showPagination = true,
  rowCount,
  pagination,
  setPagination,
}: CustomTableProps<T>) => {
  const table = useReactTable({
    data,
    columns,
    rowCount,
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: setPagination,
    state: {
      pagination,
    },
  });

  return (
    <div>
      {isLoading ? (
        <div className="flex h-[300px] items-center justify-center">
          <Loader className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : table.getRowModel()?.rows?.length ? (
        <Fragment>
          <div className="rounded-md">
            <Table>
              <TableHeader className="bg-[#e8f7f1]">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead key={header.id} className="text-[#005C5C]">
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      );
                    })}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && 'selected'}
                    className="hover:bg-fade-primary"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {showPagination ? (
            <div className="flex items-center justify-between p-6">
              <div className="flex items-center gap-1">
                <small>Page</small>
                <small>
                  {table.getState().pagination.pageIndex + 1} of{' '}
                  {table.getPageCount().toLocaleString()}
                </small>
              </div>
              <div className="space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="px-2 py-0 text-xs"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="px-2 py-0 text-xs"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                >
                  Next
                </Button>
              </div>
            </div>
          ) : null}
        </Fragment>
      ) : (
        <EmptyState subTitle="No results." />
      )}
    </div>
  );
};

export default CustomTable;
