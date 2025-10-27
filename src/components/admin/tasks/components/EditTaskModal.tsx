"use client";

import { Dispatch, SetStateAction } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Modal, ModalContent, ModalOverlay, ModalPortal } from "@/components/ui/modal";
import { Form } from "@/components/ui/form";
import FormInput from "@/components/ui/formInput";
import FormSelect from "@/components/ui/formSelect";
import FormButton from "@/components/ui/formButton";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { object, string, enum as zenum } from "zod";
import { useUpdateTaskMutation } from "@/store/services/tasks";
import { toast } from "sonner";

export enum TaskStatus {
  PENDING = "pending",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
}

interface Props {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  task: any;
}

const updateTaskSchema = object({
  description: string().min(2, "Description is required"),
  assignedTo: string().min(2, "Assigned To is required"),
  status: zenum(TaskStatus),
});

type UpdateTaskFormData = {
  description: string;
  assignedTo: string;
  status: TaskStatus;
};

const EditTaskModal = ({ open, setOpen, task }: Props) => {
  const [updateTask, { isLoading }] = useUpdateTaskMutation();

  const form = useForm<UpdateTaskFormData>({
    resolver: zodResolver(updateTaskSchema),
    defaultValues: {
      description: task.description,
      assignedTo: task.assignedTo,
      status: task.status,
    },
  });

  const { handleSubmit } = form;

  const onSubmit = async (data: UpdateTaskFormData) => {
    try {
      await updateTask({ id: task.id, ...data }).unwrap();
      toast.success("Task updated successfully");
      setOpen(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update task");
    }
  };

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <ModalPortal>
        <ModalOverlay className="fixed inset-0 bg-black bg-opacity-5" />
        <ModalContent className="w-full max-w-[400px]">
          <Card className="border-none shadow-none">
            <CardHeader className="p-0">
              <h3 className="!m-0 font-jakarta text-lg font-semibold">Edit Task</h3>
            </CardHeader>

            <CardContent className="p-0">
              <Form {...form}>
                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col space-y-4">
                  <FormInput name="description" label="Task Description" placeholder="Enter description" />
                  <FormInput name="assignedTo" label="Assigned To" placeholder="Enter assignee" />
                  <FormSelect
                    name="status"
                    label="Status"
                    placeholder="Select status"
                    options={Object.values(TaskStatus).map((s, i) => ({
                      id: i,
                      name: s.charAt(0).toUpperCase() + s.slice(1),
                    }))}
                  />
                  <div className="!mt-6 flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                    <FormButton loading={isLoading} text="Update" loadingText="Updating..." disabled={isLoading} />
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

export default EditTaskModal;
