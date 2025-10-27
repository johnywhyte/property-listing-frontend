"use client";
import dynamic from "next/dynamic";
const AdminTasksPage = dynamic(() => import("@/components/admin/tasks"));

export default function AdminTasks() {
  return <AdminTasksPage />;
}
