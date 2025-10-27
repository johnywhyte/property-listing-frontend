"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import FormButton from "@/components/ui/formButton";
import FormInput from "@/components/ui/formInput";
import FormSelect from "@/components/ui/formSelect";
import {
  Modal,
  ModalContent,
  ModalOverlay,
  ModalPortal,
} from "@/components/ui/modal";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleErrorResponse } from "@/lib/utils";
import { Dispatch, SetStateAction } from "react";
import { useForm } from "react-hook-form";
import { object, string, number, enum as zenum } from "zod";
import { useUpdatePropertyMutation } from "@/store/services/properties";
import { toast } from "sonner";

// Define PropertyStatus locally
export enum PropertyStatus {
  VACANT = "vacant",
  OCCUPIED = "occupied",
  MAINTENANCE = "maintenance",
}

interface Props {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  property: {
    id: number;
    name: string;
    address: string;
    ownerName: string;
    monthlyRent: number;
    status: PropertyStatus;
  };
}

// Zod validation schema
const updatePropertySchema = object({
  name: string().min(2, "Name is required"),
  address: string().min(2, "Address is required"),
  ownerName: string().min(2, "Owner name is required"),
  monthlyRent: number().min(0, "Monthly rent must be positive"),
  status: zenum(PropertyStatus),
});

type UpdatePropertyFormData = {
  name: string;
  address: string;
  ownerName: string;
  monthlyRent: number;
  status: PropertyStatus;
};

const EditPropertyModal = ({ open, setOpen, property }: Props) => {
  const [updateProperty, { isLoading }] = useUpdatePropertyMutation();

  const form = useForm<UpdatePropertyFormData>({
    resolver: zodResolver(updatePropertySchema),
    defaultValues: {
      name: property.name,
      address: property.address,
      ownerName: property.ownerName,
      monthlyRent: property.monthlyRent,
      status: property.status,
    },
  });

  const { handleSubmit } = form;

  const onSubmit = async (data: UpdatePropertyFormData) => {
    try {
      await updateProperty({ id: property.id, ...data }).unwrap();
      toast.success("Property updated successfully");
      setOpen(false);
    } catch (error) {
      handleErrorResponse(error);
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
                Edit Property
              </h3>
            </CardHeader>

            <CardContent className="p-0">
              <Form {...form}>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="mt-6 flex flex-col space-y-4"
                >
                  <FormInput
                    name="name"
                    label="Property Name"
                    placeholder="Enter name"
                  />
                  <FormInput
                    name="address"
                    label="Address"
                    placeholder="Enter address"
                  />
                  <FormInput
                    name="ownerName"
                    label="Owner Name"
                    placeholder="Enter owner name"
                  />
                  <FormInput
                    type="number"
                    name="monthlyRent"
                    label="Monthly Rent"
                    placeholder="Enter rent amount"
                  />

                  <FormSelect
                    name="status"
                    label="Status"
                    placeholder="--Select Status Type--"
                    options={Object.values(PropertyStatus).map(
                      (status, index) => ({
                        id: index, // can also use status itself if you prefer a string id
                        name: status.charAt(0).toUpperCase() + status.slice(1),
                      })
                    )}
                    className="!bg-white"
                  />

                  {/* <FormSelect
                    name="status"
                    label="Status"
                    placeholder="--Select Status Type--"
                    options={Object.values(PropertyStatus).map((status) => ({
                      label: status.charAt(0).toUpperCase() + status.slice(1),
                      value: status,
                    }))}
                    className="!bg-white"
                  /> */}

                  <div className="!mt-9 flex justify-between">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setOpen(false)}
                    >
                      Cancel
                    </Button>
                    <FormButton
                      loading={isLoading}
                      text="Update"
                      loadingText="Updating..."
                      className="!m-0"
                      disabled={isLoading}
                    />
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </ModalContent>
      </ModalPortal>
    </Modal>
  );
};

export default EditPropertyModal;
