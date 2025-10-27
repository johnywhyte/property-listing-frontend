"use client";
import dynamic from "next/dynamic";
const AdminTasksDetailsPage = dynamic(() => import("@/components/admin/tasks/id"));

export default function AdminTasksDetails() {
  return <AdminTasksDetailsPage />;
}
