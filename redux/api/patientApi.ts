import { Patient } from "@/@types";
import { baseQuery } from "@/services/baseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const patientApi = createApi({
  reducerPath: "patientApi",
  baseQuery,
  tagTypes: ["Patient"],
  endpoints: (builder) => ({
    getPatients: builder.query<Patient[], void>({
      query: () => "",
      transformResponse: (response: Patient[]) => {
        const jessica = response.find(
          (p) => p.name.toLowerCase() === "jessica taylor"
        );

        if (!jessica) return [];

        return [
          {
            ...jessica,
            id: "jessica-taylor",
          },
        ];
      },
      providesTags: ["Patient"],
    }),

    getJessicaTaylor: builder.query<Patient | null, void>({
      query: () => "",
      transformResponse: (response: Patient[]) => {
        const jessica = response.find(
          (p) => p.name.toLowerCase() === "jessica taylor"
        );
        return jessica
          ? {
              ...jessica,
              id: "jessica-taylor",
            }
          : null;
      },
      providesTags: [{ type: "Patient", id: "jessica-taylor" }],
    }),
  }),
});

export const { useGetPatientsQuery, useGetJessicaTaylorQuery } = patientApi;
