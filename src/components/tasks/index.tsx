/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useGetTasksQuery } from "@/store/services/tasks";
import TaskCard from "./components/TaskCard";
import { Card } from "@/components/ui/card";

const TasksPage = () => {
  const { data: tasks, isLoading } = useGetTasksQuery();

  return (
    <div className="mx-auto p-10 m-12">
      <h2 className="font-jakarta text-xl font-semibold mb-6">
        Tasks Overview
      </h2>

      {isLoading && (
        <div className="text-center py-20 text-gray-500">Loading tasks...</div>
      )}

      {!isLoading && tasks?.length === 0 && (
        <Card className="p-6 text-center text-gray-500 shadow-sm">
          No tasks available.
        </Card>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks?.map((task: any) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
