"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Modal,
  ModalContent,
  ModalOverlay,
  ModalPortal,
} from "@/components/ui/modal";
import { useDeletePropertyMutation } from "@/store/services/properties";
import { Dispatch, SetStateAction } from "react";
import { toast } from "sonner";

interface Props {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  propertyId: number;
}

const DeletePropertyModal = ({ open, setOpen, propertyId }: Props) => {
  
  const [deleteProperty, { isLoading }] = useDeletePropertyMutation();

  const handleDelete = async () => {
    try {
      await deleteProperty(propertyId).unwrap();
      toast.success("Property deleted successfully");
      setOpen(false);
      // optionally trigger a refetch if needed
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete property");
    }
  };

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <ModalPortal>
        <ModalOverlay className="fixed inset-0 bg-black bg-opacity-5" />
        <ModalContent className="w-full max-w-[400px]">
          <Card className="border-none shadow-none">
            <CardHeader className="p-0">
              <h3 className="!m-0 font-jakarta text-lg font-semibold">
                Confirm Delete
              </h3>
            </CardHeader>

            <CardContent className="p-4 flex flex-col gap-4">
              <p>Are you sure you want to delete this property?</p>

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  // loading={isLoading}
                  onClick={handleDelete}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        </ModalContent>
      </ModalPortal>
    </Modal>
  );
};

export default DeletePropertyModal;
