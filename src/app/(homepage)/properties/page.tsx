"use client";
import dynamic from "next/dynamic";

const Properties = dynamic(() => import("@/components/properties"));

export default function PropertiesPage() {
  return <Properties />;
}
