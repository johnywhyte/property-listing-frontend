"use client";

import { Dispatch, SetStateAction } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Modal,
  ModalContent,
  ModalOverlay,
  ModalPortal,
} from "@/components/ui/modal";
import { useDeleteTaskMutation } from "@/store/services/tasks";
import { toast } from "sonner";

interface Props {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  taskId: number;
}

const DeleteTaskModal = ({ open, setOpen, taskId }: Props) => {
  const [deleteTask, { isLoading }] = useDeleteTaskMutation();

  const handleDelete = async () => {
    try {
      await deleteTask(taskId).unwrap();
      toast.success("Task deleted successfully");
      setOpen(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete task");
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
              <p>Are you sure you want to delete this task?</p>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={isLoading}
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

export default DeleteTaskModal;
