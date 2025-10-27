"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import CustomTable, { CustomTableProps } from "@/components/shared/CustomTable";
import { useGetPropertiesQuery } from "@/store/services/properties";
import { PaginationState } from "@tanstack/react-table";
import { EyeIcon } from "lucide-react";
import { Edit, MoreVertical, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Fragment, useMemo, useState } from "react";
import DeletePropertyModal from "@/components/properties/components/DeletePropertyModal";
import { useDeletePropertyMutation } from "@/store/services/properties";
import { toast } from "sonner";

interface Property {
  id: string | number;
  name: string;
  address: string;
  ownerName: string;
  monthlyRent: number;
  status: string;
}

const PropertyTable = () => {
  const router = useRouter();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | number>();
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });


    const [showDeleteModal, setShowDeleteModal] = useState(false);

  const { data, isLoading, isFetching } = useGetPropertiesQuery();

  const [deleteProperty] = useDeletePropertyMutation();

  const handleDelete = async () => {
    if (!selectedId) return;
    try {
      await deleteProperty(selectedId).unwrap();
      toast.success("Property deleted successfully");
      setDeleteModalOpen(false);
    } catch (error) {
      toast.error("Failed to delete property");
    }
  };

  const columns = useMemo<CustomTableProps<Property>["columns"]>(
    () => [
      {
        accessorKey: "name",
        header: "Property Name",
        cell: ({ row }) => row.getValue("name"),
      },
      {
        accessorKey: "ownerName",
        header: "Owner Name",
        cell: ({ row }) => row.getValue("ownerName"),
      },
      {
        accessorKey: "address",
        header: "Address",
        cell: ({ row }) => row.getValue("address"),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const status = row.getValue("status") as string;
          const color =
            status === "vacant"
              ? "text-blue-600"
              : status === "occupied"
              ? "text-green-600"
              : "text-yellow-600";
          return (
            <span className={`capitalize font-medium ${color}`}>{status}</span>
          );
        },
      },
      {
        accessorKey: "monthlyRent",
        header: "Monthly Rent",
        cell: ({ row }) => `$${row.getValue("monthlyRent")}`,
      },
      {
        id: "actions",
        header: "",
        enableHiding: false,
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="h-8 w-8 border-input p-[8px] hover:bg-fade-primary"
              >
                <span className="sr-only">Open menu</span>
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                className="flex gap-2 text-xs"
                onClick={() => router.push(`/properties/${row.original.id}`)}
              >
                <EyeIcon /> View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex gap-2 text-xs"
                onClick={() =>
                  router.push(`/properties/edit/${row.original.id}`)
                }
              >
                <Edit className="h-4 w-4" /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex gap-2 text-xs text-red-500"
                onClick={() => {
                  setSelectedId(row.original.id);
                  setDeleteModalOpen(true);
                }}
              >
                <Trash2 className="h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    [router]
  );

  return (
    <Fragment>
      <Card className=" my-8 w-full max-w-[1440px] border-none p-4 shadow-[0px_4px_100px_0px_rgba(0,_0,_0,_0.06)]">
        <CustomTable
          columns={columns}
          data={data || []}
          isLoading={isLoading || isFetching}
          pagination={pagination}
          rowCount={data?.total}
          setPagination={setPagination}
        />
      </Card>

      {deleteModalOpen && (
        <DeletePropertyModal
          open={showDeleteModal}
          setOpen={setShowDeleteModal}
          propertyId={data?.id} // make sure you pass the correct property ID
        />
      )}
    </Fragment>
  );
};

export default PropertyTable;
