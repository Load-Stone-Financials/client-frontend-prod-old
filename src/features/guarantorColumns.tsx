import type { ColumnDef } from "@tanstack/react-table";
import Icon from "@mdi/react";
import { mdiEye, mdiTrashCan } from "@mdi/js";
import { formatDate } from "@/lib/format";
import { guarantorName, type Guarantor } from "@/types/guarantor";
import GuarantorStatusBadge from "@/components/dashboard/guarantor/GuarantorStatusBadge";

export const guarantorColumns = (
  onView: (guarantor: Guarantor) => void,
  onRemove: (guarantor: Guarantor) => void,
): ColumnDef<Guarantor>[] => [
  {
    header: "Name",
    id: "name",
    accessorFn: (g) => guarantorName(g),
    cell: ({ row }) => (
      <div>
        <div className="font-medium text-gray-900">{guarantorName(row.original)}</div>
        {row.original.relationship && <div className="text-xs text-gray-500">{row.original.relationship}</div>}
      </div>
    ),
  },
  {
    header: "Email",
    accessorKey: "email",
    cell: ({ row }) => <div className="text-gray-700">{row.original.email}</div>,
  },
  {
    header: "Phone",
    accessorKey: "phoneNumber",
    cell: ({ row }) => <div className="whitespace-nowrap text-gray-700">{row.original.phoneNumber}</div>,
  },
  {
    header: "Added",
    accessorKey: "createdAt",
    cell: ({ row }) => <div className="whitespace-nowrap text-gray-700">{formatDate(row.original.createdAt)}</div>,
  },
  {
    header: "Status",
    accessorKey: "status",
    cell: ({ row }) => <GuarantorStatusBadge status={row.original.status} />,
  },
  {
    header: "Action",
    id: "action",
    cell: ({ row }) => {
      const g = row.original;
      const name = guarantorName(g);
      return (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onView(g)}
            className="rounded-full bg-brand-purple-tint p-2 text-brand-purple transition hover:bg-brand-purple/15"
            aria-label={`View ${name}`}
            title="View details"
          >
            <Icon path={mdiEye} size={0.8} />
          </button>
          {g.status !== "accepted" && (
            <button
              type="button"
              onClick={() => onRemove(g)}
              className="rounded-full bg-red-100 p-2 text-red-700 transition hover:bg-red-200"
              aria-label={`Remove ${name}`}
              title="Remove"
            >
              <Icon path={mdiTrashCan} size={0.8} />
            </button>
          )}
        </div>
      );
    },
  },
];
