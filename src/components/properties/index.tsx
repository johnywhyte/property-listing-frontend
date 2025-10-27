/* eslint-disable @typescript-eslint/no-explicit-any */
// src/app/properties/page.tsx or src/pages/properties/index.tsx
"use client";

import React from "react";
import { useGetPropertiesQuery } from "@/store/services/properties";
import PropertyCard from "./components/PropertyCard";
import Loader from "@/components/shared/Loader";

const Properties = () => {
  const { data, isLoading, isError } = useGetPropertiesQuery();

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <p className="text-red-500 text-center mt-8">
        Failed to load properties.
      </p>
    );

  const properties = data?.data || data || []; 

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Properties</h1>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property: any) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>
    </div>
  );
};

export default Properties;
