/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Fragment, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EyeIcon } from "lucide-react";
import { Edit, MoreVertical, PlusIcon, Trash2 } from "lucide-react";
import CustomTable, { CustomTableProps } from "@/components/shared/CustomTable";
import { PaginationState } from "@tanstack/react-table";
import { useGetPropertiesQuery } from "@/store/services/properties";
import Loader from "@/components/shared/Loader";
import EditPropertyModal, { PropertyStatus } from "./EditPropertyModal";
import DeletePropertyModal from "./DeletePropertyModal";

const Properties = () => {
  const router = useRouter();
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const { data, isLoading, isFetching, isError } = useGetPropertiesQuery();

  // Modals state
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const properties = data?.data || data || [];

  const columns = useMemo<CustomTableProps<any>["columns"]>(
    () => [
      {
        accessorKey: "name",
        header: "Name",
        cell: ({ row }) => row.getValue("name"),
      },
      {
        accessorKey: "address",
        header: "Address",
        cell: ({ row }) => row.getValue("address"),
      },
      {
        accessorKey: "ownerName",
        header: "Owner",
        cell: ({ row }) => row.getValue("ownerName"),
      },
      {
        accessorKey: "monthlyRent",
        header: "Rent (฿)",
        cell: ({ row }) => `฿${row.getValue("monthlyRent")}`,
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const status = row.getValue("status") as string;
          const color =
            status === "vacant"
              ? "text-yellow-600 bg-yellow-50"
              : "text-green-600 bg-green-50";
          return (
            <span
              className={`capitalize px-2 py-1 rounded-md text-xs font-medium ${color}`}
            >
              {status}
            </span>
          );
        },
      },
      {
        accessorKey: "createdAt",
        header: "Created",
        cell: ({ row }) =>
          format(new Date(row.getValue("createdAt") as string), "dd/MM/yyyy"),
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
                onClick={() =>
                  router.push(`/admin/properties/${row.original.id}`)
                }
              >
                <EyeIcon className="h-4 w-4" /> View
              </DropdownMenuItem>

              {/* Open edit modal */}
              <DropdownMenuItem
                className="flex gap-2 text-xs"
                onClick={() => {
                  setSelectedProperty(row.original);
                  setShowEditModal(true);
                }}
              >
                <Edit className="h-4 w-4" /> Edit
              </DropdownMenuItem>

              {/* Open delete modal */}
              <DropdownMenuItem
                className="flex gap-2 text-xs text-red-500"
                onClick={() => {
                  setSelectedProperty(row.original);
                  setShowDeleteModal(true);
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

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <p className="text-red-500 text-center mt-8">
        Failed to load properties.
      </p>
    );

  return (
    <Fragment>
      {/* Header Section */}
      <Card className="flex flex-wrap items-center justify-between gap-y-4 rounded-none border-0 px-8 py-5 shadow-sm">
        <h1 className="text-lg font-semibold">Properties</h1>
        <Button
          onClick={() => router.push("/admin/properties/create")}
          className="flex items-center gap-1"
        >
          <PlusIcon size={"18px"} /> Add Property
        </Button>
      </Card>

      {/* Table */}
      <Card className="m-auto my-8 w-[95%] max-w-[1440px] border-none p-4 shadow-[0px_4px_100px_0px_rgba(0,_0,_0,_0.06)]">
        <CustomTable
          columns={columns}
          data={properties}
          isLoading={isLoading || isFetching}
          pagination={pagination}
          rowCount={properties.length}
          setPagination={setPagination}
        />
      </Card>

      {/* Modals */}
      {showEditModal && selectedProperty && (
        <EditPropertyModal
          open={showEditModal}
          setOpen={setShowEditModal}
          property={{
            id: selectedProperty.id,
            name: selectedProperty.name,
            address: selectedProperty.address,
            ownerName: selectedProperty.ownerName,
            monthlyRent: selectedProperty.monthlyRent,
            status: selectedProperty.status as PropertyStatus,
          }}
        />
      )}

      {showDeleteModal && selectedProperty && (
        <DeletePropertyModal
          open={showDeleteModal}
          setOpen={setShowDeleteModal}
          propertyId={selectedProperty.id}
        />
      )}
    </Fragment>
  );
};

export default Properties;
