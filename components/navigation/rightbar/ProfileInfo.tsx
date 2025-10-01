import Image from "next/image";
import { formatDateToLong } from "@/utils/format-date";
import { useGetJessicaTaylorQuery } from "@/redux/api/patientApi";
import { Loader2 } from "lucide-react";

const ProfileInfo = () => {
  const { data: patients, isLoading } = useGetJessicaTaylorQuery();

  if (!patients || isLoading)
    return (
      <div className="flex justify-center bg-white h-[100%] rounded-2xl">
        <Loader2 className="animate-spin w-5 h-5 text-gray-500 mt-8" />
      </div>
    );

  return (
    <section className="bg-white rounded-2xl px-5 pb-8 text-primary">
      <div className="flex flex-col justify-center items-center pt-8">
        <Image
          src="/assets/images/jessica.png"
          alt="Profile"
          width={200}
          height={200}
          className="rounded-full shrink-0"
        />
      </div>
      <div>
        <h1 className="text-primary text-2xl font-extrabold text-center mt-5">
          {patients.name}
        </h1>
        <div className="flex items-center gap-3.5 mt-6">
          <div className="bg-gray-100 p-0.5 rounded-full">
            <Image
              src="/assets/icons/Birthicon.png"
              alt="birth icon"
              width={32}
              height={32}
              className="shrink-0"
            />
          </div>
          <span className="inline-block">
            <h3 className="text-sm font-medium mb-0.5">Date of Birth</h3>
            <h4 className="font-bold text-sm">
              {formatDateToLong(patients.date_of_birth)}
            </h4>
          </span>
        </div>
        <div className="flex items-center gap-3.5 mt-6">
          <div className="bg-gray-100 p-0.5 rounded-full">
            <Image
              src="/assets/icons/FemaleIcon.png"
              alt="birth icon"
              width={32}
              height={32}
              className="shrink-0"
            />
          </div>
          <span className="inline-block">
            <h3 className="text-sm font-medium mb-0.5">Gender</h3>
            <h4 className="font-bold text-sm">{patients.gender}</h4>
          </span>
        </div>
        <div className="flex items-center gap-3.5 mt-6">
          <div className="bg-gray-100 p-0.5 rounded-full">
            <Image
              src="/assets/icons/Phoneicon.png"
              alt="Phoneicon"
              width={32}
              height={32}
              className="shrink-0"
            />
          </div>
          <span className="inline-block">
            <h3 className="text-sm font-medium mb-0.5">Contact Info</h3>
            <h4 className="font-bold text-sm">{patients.phone_number}</h4>
          </span>
        </div>
        <div className="flex items-center gap-3.5 mt-6">
          <div className="bg-gray-100 p-0.5 rounded-full">
            <Image
              src="/assets/icons/Phoneicon.png"
              alt="Phoneicon"
              width={32}
              height={32}
              className="shrink-0"
            />
          </div>
          <span className="inline-block">
            <h3 className="text-sm font-medium mb-0.5">Emergency Contacts</h3>
            <h4 className="font-bold text-sm">{patients.emergency_contact}</h4>
          </span>
        </div>
        <div className="flex items-center gap-3.5 mt-6">
          <div className="bg-gray-100 p-0.5 rounded-full">
            <Image
              src="/assets/icons/InsuranceIcon.png"
              alt="Insurance icon"
              width={32}
              height={32}
              className="shrink-0"
            />
          </div>
          <span className="inline-block">
            <h3 className="text-sm font-medium mb-0.5">Insurance Provider</h3>
            <h4 className="font-bold text-sm">{patients.insurance_type}</h4>
          </span>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center mt-8">
        <button className="text-sm font-bold bg-custom8 py-2 px-8 rounded-full">
          Show All Information
        </button>
      </div>
    </section>
  );
};

export default ProfileInfo;
