import * as React from 'react';
import { cn } from '@/lib/utils';

const DocsTable = React.forwardRef<HTMLTableElement, React.HTMLAttributes<HTMLTableElement>>(
  ({ className, ...props }, ref) => (
    <div className="border-border/50 w-full overflow-x-auto rounded-lg border">
      <table ref={ref} className={cn('!my-0 min-w-full text-left text-sm', className)} {...props} />
    </div>
  )
);
DocsTable.displayName = 'DocsTable';

const DocsTableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead
    ref={ref}
    className={cn(
      'bg-muted/50 text-muted-foreground border-border/50 border-b font-medium',
      className
    )}
    {...props}
  />
));
DocsTableHeader.displayName = 'DocsTableHeader';

const DocsTableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody ref={ref} className={cn('bg-background', className)} {...props} />
));
DocsTableBody.displayName = 'DocsTableBody';

const DocsTableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      'hover:bg-muted/50 data-[state=selected]:bg-muted border-border/50 border-b transition-colors last:border-0',
      className
    )}
    {...props}
  />
));
DocsTableRow.displayName = 'DocsTableRow';

const DocsTableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      'text-muted-foreground py-2 pr-4 pl-6 text-left align-middle font-medium first:pl-6 last:pr-6 [&:has([role=checkbox])]:pr-0',
      className
    )}
    {...props}
  />
));
DocsTableHead.displayName = 'DocsTableHead';

const DocsTableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn(
      'py-2 pr-4 pl-6 align-middle first:pl-6 last:pr-6 [&:has([role=checkbox])]:pr-0',
      className
    )}
    {...props}
  />
));
DocsTableCell.displayName = 'DocsTableCell';

export { DocsTable, DocsTableHeader, DocsTableBody, DocsTableHead, DocsTableRow, DocsTableCell };
