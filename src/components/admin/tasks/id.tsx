"use client";

import { useParams } from "next/navigation";
import { useGetTaskByIdQuery } from "@/store/services/tasks";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, CalendarDays, User } from "lucide-react";
import { format } from "date-fns";

export default function ViewTaskPage() {
  const { id } = useParams();
  const { data: task, isLoading } = useGetTaskByIdQuery(id);

  if (isLoading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading task details...
      </div>
    );
  }

  if (!task) {
    return (
      <div className="text-center py-10 text-gray-500">Task not found.</div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Card className="border-none shadow-md">
        <CardHeader>
          <h2 className="text-xl font-semibold">{task.description}</h2>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <Badge className="capitalize">{task.status}</Badge>
            <Badge variant="outline" className="capitalize">
              {task.type}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <span>
              {task.property.name} — {task.property.address}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-gray-500" />
            <span>Assigned to: {task.assignedTo}</span>
          </div>

          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-gray-500" />
            <span>{format(new Date(task.date), "MMM dd, yyyy")}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
