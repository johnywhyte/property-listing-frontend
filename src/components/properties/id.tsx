"use client";

import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  useGetPropertyByIdQuery,
  useDeletePropertyMutation,
} from "@/store/services/properties";
import EditPropertyModal from "./components/EditPropertyModal";
import DeletePropertyModal from "./components/DeletePropertyModal";

const PropertyDetails = () => {
  const router = useRouter();
  const { id } = useParams();
  const { data, isLoading, isError } = useGetPropertyByIdQuery(Number(id), {
    skip: !id,
  });
  const [deleteProperty] = useDeletePropertyMutation();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = async () => {
    await deleteProperty(Number(id));
    setShowDeleteModal(false);
    router.push("/properties"); // go back to the list after delete
  };

  if (isLoading) return <p className="text-lg p-4">Loading...</p>;
  if (isError)
    return <p className="text-lg p-4 text-red-500">Error loading property.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md mt-6">
      <h1 className="text-3xl font-bold mb-4">{data?.name}</h1>

      <div className="mb-6 space-y-2">
        <p className="text-lg">
          <span className="font-semibold">Address:</span> {data?.address}
        </p>
        <p className="text-lg">
          <span className="font-semibold">Owner:</span> {data?.ownerName}
        </p>
        <p className="text-lg">
          <span className="font-semibold">Monthly Rent:</span>{" "}
          {data?.monthlyRent}
        </p>
        <p className="text-lg">
          <span className="font-semibold">Status:</span> {data?.status}
        </p>
      </div>

      <div className="flex gap-4">
        <button
          className="bg-yellow-500 text-white px-5 py-2 rounded-md text-lg hover:bg-yellow-600 transition"
          onClick={() => setShowEditModal(true)}
        >
          Edit
        </button>
        <button
          className="bg-red-500 text-white px-5 py-2 rounded-md text-lg hover:bg-red-600 transition"
          onClick={() => setShowDeleteModal(true)}
        >
          Delete
        </button>
        <button
          className="bg-gray-300 text-gray-800 px-5 py-2 rounded-md text-lg hover:bg-gray-400 transition"
          onClick={() => router.push("/properties")}
        >
          Back
        </button>
      </div>

      {/* Edit modal */}
      {showEditModal && (
        <EditPropertyModal
          open={showEditModal}
          setOpen={setShowEditModal}
          property={data}
        />
      )}

      {showDeleteModal && (
        <DeletePropertyModal
          open={showDeleteModal}
          setOpen={setShowDeleteModal}
          propertyId={data?.id} // make sure you pass the correct property ID
        />
      )}
    </div>
  );
};

export default PropertyDetails;
