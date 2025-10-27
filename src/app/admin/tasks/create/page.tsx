"use client";
import dynamic from "next/dynamic";
const AdminCreateTasksPage = dynamic(
  () => import("@/components/admin/tasks/components/CreateTaskPage")
);

export default function AdminCreateTasks() {
  return <AdminCreateTasksPage />;
}
