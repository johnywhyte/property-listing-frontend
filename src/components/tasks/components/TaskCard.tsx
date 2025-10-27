"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin, User } from "lucide-react";
import { format } from "date-fns";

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
  "in_progress": "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
};

export default function TaskCard({ task }: TaskCardProps) {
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

        <div>
          <Badge variant="outline" className="capitalize">
            {task.type}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
