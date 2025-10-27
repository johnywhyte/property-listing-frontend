"use client";

// import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import FormButton from "@/components/ui/formButton";
import FormInput from "@/components/ui/formInput";
import FormSelect from "@/components/ui/formSelect";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleErrorResponse } from "@/lib/utils";
import { useForm } from "react-hook-form";
import { object, string, number, enum as zenum } from "zod";
import { useCreatePropertyMutation } from "@/store/services/properties";
import { toast } from "sonner";


// Zod validation schema for create
const createPropertySchema = object({
  name: string().min(2, "Name is required"),
  address: string().min(2, "Address is required"),
  ownerName: string().min(2, "Owner name is required"),
  monthlyRent: string().min(0, "Monthly rent must be positive"),
  status: zenum(["vacant", "occupied", "maintenance"]),
});

type CreatePropertyFormData = {
  name: string;
  address: string;
  ownerName: string;
  monthlyRent: string;
  status: "vacant" | "occupied" | "maintenance";
};

const CreatePropertyPage = () => {
  const [createProperty, { isLoading }] = useCreatePropertyMutation();

  const form = useForm<CreatePropertyFormData>({
    resolver: zodResolver(createPropertySchema),
    defaultValues: {
      name: "",
      address: "",
      ownerName: "",
      monthlyRent: "",
      status: "vacant",
    },
  });

  const { handleSubmit } = form;

  const onSubmit = async (data: CreatePropertyFormData) => {
    try {
      await createProperty(data).unwrap();
      toast.success("Property created successfully");
      form.reset(); 
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  return (
    <div className="max-w-2xl  m-10">
      <Card className="border-none shadow-md">
        <CardHeader className="p-4">
          <h3 className="!m-0 font-jakarta text-lg font-semibold">
            Create Property
          </h3>
        </CardHeader>
        <CardContent className="p-4">
          <Form {...form}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col space-y-4"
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
                // type="number"
                name="monthlyRent"
                label="Monthly Rent"
                placeholder="Enter rent amount"
              />
              <FormSelect
                name="status"
                label="Status"
                placeholder="--Select Status Type--"
                options={[
                  { id: "vacant", name: "Vacant" },
                  { id: "occupied", name: "Occupied" },
                  { id: "maintenance", name: "Maintenance" },
                ]}
                className=""
              />
              <div className="flex justify-end mt-6">
                <FormButton
                  loading={isLoading}
                  text="Create"
                  loadingText="Creating..."
                  className="!m-0"
                  disabled={isLoading}
                />
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreatePropertyPage;
