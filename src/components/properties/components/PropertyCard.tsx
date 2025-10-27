"use client";
import React, { useState } from "react";
import { useDeletePropertyMutation } from "@/store/services/properties";
import DeleteConfirmationModal from "./DeletePropertyModal";
// import EditPropertyModal from "./EditPropertyModal";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface PropertyCardProps {
  id: number;
  name: string;
  address: string;
  ownerName: string;
  monthlyRent: number;
  status: string;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  id,
  name,
  address,
  ownerName,
  monthlyRent,
  status,
}) => {
  const router = useRouter();
  const [deleteProperty] = useDeletePropertyMutation();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  // const [showEditModal, setShowEditModal] = useState(false);

  const handleDelete = async () => {
    await deleteProperty(id);
    setShowDeleteModal(false);
  };

  return (
    <div className="border p-8  rounded-3xl shadow">
      <Image
        src="/propertytwo.png"
        alt="Property Image"
        width={80}
        height={40}
        className="mb-4 rounded"
      />

      <div>
        <h2 className="font-bold">{name}</h2>
        <p>{address}</p>
        <p>Owner: {ownerName}</p>
        <p>Rent: {monthlyRent}</p>
        <p>Status: {status}</p>

        <div className="flex gap-2 mt-2">
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded"
            onClick={() => router.push(`/properties/${id}`)}
          >
            View
          </button>
          {/* <button
          className="bg-yellow-500 text-white px-3 py-1 rounded"
          onClick={() => setShowEditModal(true)}
        >
          Edit
        </button> */}
          <button
            className="bg-red-500 text-white px-3 py-1 rounded"
            onClick={() => setShowDeleteModal(true)}
          >
            Delete
          </button>
        </div>

        {/* {showDeleteModal && (
        <DeleteConfirmationModal
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteModal(false)}
        />
      )} */}

        {/* {showEditModal && (
        <EditPropertyModal
          property={{ id, name, address, ownerName, monthlyRent, status }}
          onClose={() => setShowEditModal(false)}
        />
      )} */}
      </div>
    </div>
  );
};

export default PropertyCard;
