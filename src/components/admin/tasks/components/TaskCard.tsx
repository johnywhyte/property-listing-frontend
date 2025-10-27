"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin, User, Eye, Edit2, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useDeleteTaskMutation } from "@/store/services/tasks";

interface TaskCardProps {
  task: {
    id: number;
    description: string;
    type: string;
    assignedTo: string;
    status: string;
    date: string;
    property: {
      id: number;
      name: string;
      address: string;
      status: string;
    };
  };
}

const statusColor = {
  pending: "bg-yellow-100 text-yellow-800",
  "in progress": "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
};

export default function TaskCard({ task }: TaskCardProps) {
  const router = useRouter();
  const [deleteTask, { isLoading }] = useDeleteTaskMutation();

  const handleDelete = async () => {
    try {
      await deleteTask(task.id).unwrap();
      toast.success("Task deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete task");
    }
  };

  return (
    <Card className="w-full border-none shadow-md hover:shadow-lg transition-all">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <h3 className="font-jakarta text-base font-semibold leading-tight">
            {task.description}
          </h3>
          <Badge
            className={`${
              statusColor[task.status as keyof typeof statusColor] ||
              "bg-gray-100 text-gray-800"
            }`}
          >
            {task.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-gray-500" />
          <span>{task.property.name}</span>
        </div>

        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-gray-500" />
          <span>Assigned to: {task.assignedTo}</span>
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-gray-500" />
          <span>{format(new Date(task.date), "MMM dd, yyyy")}</span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Badge variant="outline" className="capitalize">
            {task.type}
          </Badge>

          {/* Action Icons */}
          <div className="flex items-center gap-3">
            <Eye
              className="h-4 w-4 text-blue-600 cursor-pointer hover:scale-110 transition"
              onClick={() => router.push(`/admin/tasks/${task.id}`)}
            />
            <Edit2
              className="h-4 w-4 text-green-600 cursor-pointer hover:scale-110 transition"
              onClick={() => router.push(`/admin/tasks/edit/${task.id}`)}
            />
            <Trash2
              className="h-4 w-4 text-red-600 cursor-pointer hover:scale-110 transition"
              onClick={handleDelete}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}