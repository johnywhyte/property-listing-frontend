"use client";
import dynamic from "next/dynamic";

const Tasks = dynamic(() => import("@/components/tasks/index"));

export default function TasksPage() {
  return <Tasks />;
}
