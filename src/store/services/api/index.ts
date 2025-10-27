import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { cacher } from "./rtkQueryCacheUtils";

// Base API configuration
const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:8000",
  prepareHeaders: (headers) => {
    return headers;
  },
});

const baseQueryWithHandler: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);
  return result;
};

const api = createApi({
  baseQuery: baseQueryWithHandler,
  tagTypes: [...cacher.defaultTags, "PROPERTIES", "TASKS"],
  endpoints: () => ({}),
  refetchOnReconnect: true,
});

export default api;
