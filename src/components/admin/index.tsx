"use client";

import { Card, CardContent } from "@/components/ui/card";
import PropertyTable from "./properties/PropertyTable";
import { useGetPropertiesQuery } from "@/store/services/properties";

const DashboardPage = () => {
  // Fetch property data
  const { data: properties = [], isLoading } = useGetPropertiesQuery();

  // Handle empty or loading state gracefully
  const totalProperties = properties?.length || 0;

  // Calculate counts based on property status
  const vacantCount = properties.filter(
    (property) => property.status?.toLowerCase() === "vacant"
  ).length;

  const occupiedCount = properties.filter(
    (property) => property.status?.toLowerCase() === "occupied"
  ).length;

  const maintenanceCount = properties.filter(
    (property) => property.status?.toLowerCase() === "maintenance"
  ).length;

  // Example total tasks (replace this with your actual tasks query later)
  const totalTasks = 0; // or useGetTasksQuery() if available

  return (
    <div className="p-6 space-y-8">
      {/* === Summary Cards === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-[#ffffff] border-none">
          <CardContent className="p-6">
            <p className="text-gray-500">Vacant Properties</p>
            <h2 className="text-3xl font-bold mt-2">
              {isLoading ? "..." : vacantCount}
            </h2>
          </CardContent>
        </Card>

        <Card className="bg-[#ffffff] border-none ">
          <CardContent className="p-6">
            <p className="text-gray-500">Occupied Properties</p>
            <h2 className="text-3xl font-bold  mt-2">
              {isLoading ? "..." : occupiedCount}
            </h2>
          </CardContent>
        </Card>

        <Card className="bg-[#ffffff] border-none ">
          <CardContent className="p-6">
            <p className="text-gray-500">Under Maintenance</p>
            <h2 className="text-3xl font-bold  mt-2">
              {isLoading ? "..." : maintenanceCount}
            </h2>
          </CardContent>
        </Card>

        <Card className="bg-[#ffffff] border-none ">
          <CardContent className="p-6">
            <p className="text-gray-500">Total Properties</p>
            <h2 className="text-3xl font-bold  mt-2">
              {isLoading ? "..." : totalProperties}
            </h2>
          </CardContent>
        </Card>
      </div>

      {/* === Property Table === */}
      <PropertyTable />
    </div>
  );
};

export default DashboardPage;
