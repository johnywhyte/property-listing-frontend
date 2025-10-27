/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import FormButton from "@/components/ui/formButton";
import FormInput from "@/components/ui/formInput";
import FormSelect from "@/components/ui/formSelect";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleErrorResponse } from "@/lib/utils";
import { useForm } from "react-hook-form";
import { object, string, enum as zenum } from "zod";
import { useCreateTaskMutation } from "@/store/services/tasks";
import { useGetPropertiesQuery } from "@/store/services/properties";
import { toast } from "sonner";

// ✅ Define enums inline
const createTaskSchema = object({
  description: string().min(2, "Task description is required"),
  assignedTo: string().min(2, "Assigned To is required"),
  type: zenum(["cleaning", "maintenance", "inspection"]),
  status: zenum(["pending", "in progress", "done"]),
  date: string().min(1, "Date is required"),
  propertyId: string().min(1, "Property selection is required"),
});

type CreateTaskFormData = {
  description: string;
  assignedTo: string;
  type: "cleaning" | "maintenance" | "inspection";
  status: "pending" | "in progress" | "done";
  date: string;
  propertyId: string;
};

const CreateTaskPage = () => {
  const [createTask, { isLoading }] = useCreateTaskMutation();
  const { data: properties, isLoading: isPropertiesLoading } =
    useGetPropertiesQuery();

    console.log(properties)

  const form = useForm<CreateTaskFormData>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      description: "",
      assignedTo: "",
      type: "cleaning",
      status: "pending",
      date: "",
      propertyId: "",
    },
  });

  const { handleSubmit } = form;

  const onSubmit = async (data: CreateTaskFormData) => {
    try {
      const payload = {
        description: data.description,
        type: data.type,
        assignedTo: data.assignedTo,
        status: data.status,
        date: data.date,
        property: {
          id: Number(data.propertyId),
        },
      };

      await createTask(payload).unwrap();
      toast.success("Task created successfully");
      form.reset();
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  return (
    <div className="max-w-2xl m-10">
      <Card className="border-none shadow-md">
        <CardHeader className="p-4">
          <h3 className="!m-0 font-jakarta text-lg font-semibold">
            Create Task
          </h3>
        </CardHeader>
        <CardContent className="p-4">
          <Form {...form}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col space-y-4"
            >
              <FormInput
                name="description"
                label="Task Description"
                placeholder="Enter task description"
              />
              <FormInput
                name="assignedTo"
                label="Assigned To"
                placeholder="Enter assignee"
              />
              <FormSelect
                name="type"
                label="Task Type"
                placeholder="--Select Type--"
                options={[
                  { id: "cleaning", name: "Cleaning" },
                  { id: "maintenance", name: "Maintenance" },
                  { id: "inspection", name: "Inspection" },
                ]}
              />
              <FormSelect
                name="status"
                label="Status"
                placeholder="--Select Status--"
                options={[
                  { id: "pending", name: "Pending" },
                  { id: "in progress", name: "In Progress" },
                  { id: "done", name: "Done" },
                ]}
              />
              <FormInput
                name="date"
                type="datetime-local"
                label="Task Date"
                placeholder="Select date and time"
              />
              <FormSelect
                name="propertyId"
                label="Property"
                placeholder={
                  isPropertiesLoading
                    ? "Loading properties..."
                    : "--Select Property--"
                }
                options={
                  properties?.map((p: any) => ({
                    id: String(p.id),
                    name: p.name,
                  })) || []
                }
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

export default CreateTaskPage;
