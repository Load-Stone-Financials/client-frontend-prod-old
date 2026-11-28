import type { ColumnDef } from "@tanstack/react-table";
import Button from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";
import type { LoanSummary } from "@/types/lending";
import LoanStatusBadge from "@/components/dashboard/loan/LoanStatusBadge";
import { formatDate } from "@/lib/format";

export const loanColumns = (onViewDetails: (loan: LoanSummary) => void): ColumnDef<LoanSummary>[] => [
  {
    accessorKey: "createdAt",
    header: "Requested",
    cell: ({ row }) => <div className="text-start text-gray-700">{formatDate(row.original.createdAt)}</div>,
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => <div className="font-semibold text-gray-900">{formatCurrency(row.original.amount)}</div>,
  },
  {
    accessorKey: "loanTenor",
    header: "Duration",
    cell: ({ row }) => <div className="text-gray-700">{row.original.loanTenor}</div>,
  },
  {
    accessorKey: "reason",
    header: "Purpose",
    cell: ({ row }) => <div className="text-gray-700">{row.original.reason}</div>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <LoanStatusBadge loan={row.original} />,
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row }) => (
      <Button content="View" classes="btn-sm secondary-btn" onClick={() => onViewDetails(row.original)} />
    ),
  },
];
