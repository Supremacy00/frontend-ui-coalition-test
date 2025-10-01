"use client";
import BloodPressureChart from "../../chart/BloodPressureChart";
import DiagnosticList from "./DiagnosticList";
import { useGetJessicaTaylorQuery } from "@/redux/api/patientApi";
import { Loader2 } from "lucide-react";

const PatientsContentLayout = () => {
  const { data: patient, isLoading } = useGetJessicaTaylorQuery();

  if (isLoading) {
    return (
      <div className="flex justify-center bg-white h-[100%] rounded-2xl">
        <Loader2 className="animate-spin w-5 h-5 text-gray-500 mt-8" />
      </div>
    );
  }
  return (
    <div className="space-y-5">
      <BloodPressureChart />
      <DiagnosticList diagnosticList={patient?.diagnostic_list || []} />
    </div>
  );
};

export default PatientsContentLayout;
