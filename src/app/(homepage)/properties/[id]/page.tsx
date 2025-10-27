"use client";
import dynamic from "next/dynamic";

const PropertiesDetails = dynamic(() => import("@/components/properties/id"));

export default function PropertiesDetailsPage() {
  return <PropertiesDetails />;
}
