import { type ReactNode } from 'react';
import { Skeleton } from './Skeleton';
import { EmptyState } from './EmptyState';
import './DataTable.css';

export interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
  width?: string;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  keyExtractor: (item: T) => string;
  getRowClassName?: (item: T, index: number) => string;
}

export function DataTable<T>({
  columns,
  data,
  isLoading = false,
  emptyTitle = 'No data available',
  emptyDescription = 'There are no records to display.',
  emptyAction,
  keyExtractor,
  getRowClassName,
}: DataTableProps<T>) {
  if (isLoading) {
    return (
      <div className="ui-datatable-container">
        <div className="ui-datatable-wrapper ui-surface">
          <table className="ui-datatable">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col.key} style={{ width: col.width }}>
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((idx) => (
                <tr key={idx}>
                  {columns.map((col) => (
                    <td key={col.key}>
                      <Skeleton height={16} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="ui-datatable-container">
        <div className="ui-surface">
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            action={emptyAction}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="ui-datatable-container">
      {/* Desktop Table View */}
      <div className="ui-datatable-wrapper ui-surface">
        <table className="ui-datatable">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} style={{ width: col.width }}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => (
              <tr
                key={keyExtractor(item)}
                className={getRowClassName ? getRowClassName(item, idx) : undefined}
              >
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.render ? col.render(item) : (item as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Card List View (<768px) */}
      <div className="ui-datatable-mobile-list">
        {data.map((item, idx) => (
          <div
            key={keyExtractor(item)}
            className={`ui-datatable-mobile-card ui-surface ${
              getRowClassName ? getRowClassName(item, idx) : ''
            }`}
          >
            {columns.map((col) => (
              <div key={col.key} className="ui-datatable-mobile-row">
                <span className="ui-datatable-mobile-label">{col.header}:</span>
                <span className="ui-datatable-mobile-value">
                  {col.render ? col.render(item) : (item as any)[col.key]}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
