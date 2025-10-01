import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const createAuthHeader = () => {
  const username = process.env.NEXT_PUBLIC_API_USERNAME || "coalition";
  const password = process.env.NEXT_PUBLIC_API_PASSWORD || "skills-test";
  return `Basic ${btoa(`${username}:${password}`)}`;
};

export const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30000,
  prepareHeaders: (headers) => {
    headers.set("Authorization", createAuthHeader());
    return headers;
  },
});
