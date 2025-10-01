import { useGetPatientsQuery } from "@/redux/api/patientApi";
import Image from "next/image";

const LabResults = () => {
  const { data: patients } = useGetPatientsQuery();

  return (
    <section className="mt-4 bg-white rounded-xl pt-5 px-5 pb-0.5">
      <h3 className="text-lg font-extrabold mb-3">Lab Results</h3>

      {patients?.map((patient) => (
        <div key={patient.id} className="mb-4 text-primary">
          <ul className="mt-1 space-y-1">
            {patient.lab_results.map((result, index) => (
              <li key={index} className="flex items-center justify-between py-2.5 px-4 text-[0.8125rem] hover:bg-neutral cursor-pointer">
                <h3>{result}</h3>
                <Image
                  src="/assets/icons/download.svg"
                  alt="Profile"
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

export default LabResults;
