"use client";
import { useGetPatientsQuery } from "@/redux/api/patientApi";
import { Loader2 } from "lucide-react";
import Image from "next/image";

const SideBar = () => {
  const { data: patients, isLoading } = useGetPatientsQuery();

  return (
    <div className="h-full">
      <div className="flex justify-between items-center p-5">
        <h2 className="text-2xl font-extrabold text-primary">Patients</h2>
        <Image
          src="/assets/icons/search.png"
          alt="Profile"
          width={18}
          height={18}
          className="shrink-0"
        />
      </div>
      {isLoading ? (
        <div className="flex justify-center h-full">
          <Loader2 className="animate-spin w-5 h-5 text-gray-500" />
        </div>
      ) : (
        <nav>
          <ul className="space-y-1">
            {patients?.map((patient) => {
              const isActive = patient.id === "jessica-taylor";

              return (
                <li key={patient.id}>
                  <div
                    className={`flex items-center justify-between px-5 py-3.5 space-x-2 ${
                      isActive
                        ? "bg-custom1 hover:bg-custom1"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Image
                        src={patient?.profile_picture}
                        alt="Profile"
                        width={48}
                        height={48}
                        className="rounded-full shrink-0"
                      />
                      <div>
                        <h2 className="text-sm text-primary font-bold">
                          {patient.name}
                        </h2>
                        <h3 className="text-secondary text-xs font-light mt-1">
                          {patient.gender} {patient.age}
                        </h3>
                      </div>
                    </div>
                    <Image
                      src="/assets/icons/moreicon.svg"
                      alt="Profile"
                      width={15}
                      height={15}
                      className="shrink-0"
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
};

export default SideBar;
