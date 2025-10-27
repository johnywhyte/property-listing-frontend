"use client";
import dynamic from "next/dynamic";

const AdminPage = dynamic(() => import("@/components/admin"));

export default function Admin() {
  return (
      <AdminPage />
  );
}
