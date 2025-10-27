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
import { Edit, MoreVertical, PlusIcon, Trash2 } from "lucide-react";
import CustomTable, { CustomTableProps } from "@/components/shared/CustomTable";
import { PaginationState } from "@tanstack/react-table";
import { useGetTasksQuery } from "@/store/services/tasks";
import Loader from "@/components/shared/Loader";
import EditTaskModal from "./components/EditTaskModal";
import DeleteTaskModal from "./components/DeleteTaskModal";

const AdminTasksTable = () => {
  const router = useRouter();
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const {
    data: tasksData,
    isLoading,
    isFetching,
    isError,
  } = useGetTasksQuery();
  const tasks = tasksData?.data || tasksData || [];

  // Modals state
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const columns = useMemo<CustomTableProps<any>["columns"]>(
    () => [
      {
        accessorKey: "description",
        header: "Task",
        cell: ({ row }) => row.getValue("description"),
      },
      {
        accessorKey: "assignedTo",
        header: "Assigned To",
        cell: ({ row }) => row.getValue("assignedTo"),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const status = row.getValue("status") as string;
          const color =
            status === "completed"
              ? "text-green-600 bg-green-50"
              : status === "in_progress"
              ? "text-blue-600 bg-blue-50"
              : "text-yellow-600 bg-yellow-50";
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
        accessorKey: "date",
        header: "Due Date",
        cell: ({ row }) => format(new Date(row.getValue("date")), "dd/MM/yyyy"),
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
                onClick={() => {
                  setSelectedTask(row.original);
                  setShowEditModal(true);
                }}
              >
                <Edit className="h-4 w-4" /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex gap-2 text-xs text-red-500"
                onClick={() => {
                  setSelectedTask(row.original);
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
    []
  );

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <p className="text-red-500 text-center mt-8">Failed to load tasks.</p>
    );

  return (
    <Fragment>
      {/* Header */}
      <Card className="flex flex-wrap items-center justify-between gap-y-4 rounded-none border-0 px-8 py-5 shadow-sm">
        <h1 className="text-lg font-semibold">Tasks</h1>
        <Button
          onClick={() => router.push("/admin/tasks/create")}
          className="flex items-center gap-1"
        >
          <PlusIcon size={"18px"} /> Add Task
        </Button>
      </Card>

      {/* Table */}
      <Card className="m-auto my-8 w-[95%] max-w-[1440px] border-none p-4 shadow-[0px_4px_100px_0px_rgba(0,_0,_0,_0.06)]">
        <CustomTable
          columns={columns}
          data={tasks}
          isLoading={isLoading || isFetching}
          pagination={pagination}
          rowCount={tasks.length}
          setPagination={setPagination}
        />
      </Card>

      {/* Modals */}
      {showEditModal && selectedTask && (
        <EditTaskModal
          open={showEditModal}
          setOpen={setShowEditModal}
          task={selectedTask}
        />
      )}

      {showDeleteModal && selectedTask && (
        <DeleteTaskModal
          open={showDeleteModal}
          setOpen={setShowDeleteModal}
          taskId={selectedTask.id}
        />
      )}
    </Fragment>
  );
};

export default AdminTasksTable;
