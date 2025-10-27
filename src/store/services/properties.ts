/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/store/services/api";

const baseUrl = "/properties";

export const propertiesApi = api.injectEndpoints({
  endpoints: (build) => ({
    // Get all properties
    getProperties: build.query<any, void>({
      query: () => ({
        url: `${baseUrl}`,
        method: "GET",
      }),
      providesTags: ["PROPERTIES"],
    }),

    // Get a single property by ID
    getPropertyById: build.query({
      query: (id) => ({
        url: `${baseUrl}/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "PROPERTIES", id }],
    }),

    // Create a new property
    createProperty: build.mutation({
      query: (property) => ({
        url: `${baseUrl}`,
        method: "POST",
        body: property,
      }),
      invalidatesTags: ["PROPERTIES"],
    }),

    // Update property details
    updateProperty: build.mutation({
      query: ({ id, ...data }) => ({
        url: `${baseUrl}/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "PROPERTIES", id },
        "PROPERTIES",
      ],
    }),

    // Delete a property
    deleteProperty: build.mutation({
      query: (id) => ({
        url: `${baseUrl}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["PROPERTIES"],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetPropertiesQuery,
  useGetPropertyByIdQuery,
  useCreatePropertyMutation,
  useUpdatePropertyMutation,
  useDeletePropertyMutation,
} = propertiesApi;
