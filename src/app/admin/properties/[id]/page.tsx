"use client";
import dynamic from "next/dynamic";

const AdminPropertiesDetailsPage = dynamic(() => import("@/components/admin/properties/id"));

export default function AdminPropertiesDetails() {
  return (
      <AdminPropertiesDetailsPage />
  );
}
