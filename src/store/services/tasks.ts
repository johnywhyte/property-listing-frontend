/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/store/services/api";

const baseUrl = "/tasks";

export const tasksApi = api.injectEndpoints({
  endpoints: (build) => ({
    // Get all tasks
    getTasks: build.query<any, void>({
      query: () => ({
        url: `${baseUrl}`,
        method: "GET",
      }),
      providesTags: ["TASKS"],
    }),

    // Get a single task by ID
    getTaskById: build.query({
      query: (id) => ({
        url: `${baseUrl}/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "TASKS", id }],
    }),

    // Create a new task
    createTask: build.mutation({
      query: (task) => ({
        url: `${baseUrl}`,
        method: "POST",
        body: task,
      }),
      invalidatesTags: ["TASKS"],
    }),

    // Update task details
    updateTask: build.mutation({
      query: ({ id, ...data }) => ({
        url: `${baseUrl}/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "TASKS", id },
        "TASKS",
      ],
    }),

    // Delete a task
    deleteTask: build.mutation({
      query: (id) => ({
        url: `${baseUrl}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["TASKS"],
    }),
  }),

  overrideExisting: true,
});

export const {
  useGetTasksQuery,
  useGetTaskByIdQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = tasksApi;
