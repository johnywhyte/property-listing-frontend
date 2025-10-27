"use client";
import dynamic from "next/dynamic";

const AdminPropertiesPage = dynamic(() => import("@/components/admin/properties/index"));

export default function AdminProperties() {
  return (
      <AdminPropertiesPage />
  );
}
