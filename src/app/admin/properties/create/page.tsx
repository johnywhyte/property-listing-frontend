"use client";
import dynamic from "next/dynamic";

const CreateProperties = dynamic(() => import("@/components/admin/properties/CreateProperty"));

export default function CreatePropertiesPage() {
  return <CreateProperties />;
}
