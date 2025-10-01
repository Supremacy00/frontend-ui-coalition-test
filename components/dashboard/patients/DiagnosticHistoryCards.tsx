import { Patient } from "@/@types";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import Image from "next/image";

const DiagnosticHistoryCards = ({ patient }: { patient: Patient }) => {
  const latest = patient.diagnosis_history?.[0];

  const getTrendArrow = (level?: string) => {
    if (!level) return null;
    const l = level.toLowerCase();
    if (l.includes("higher"))
      return <TiArrowSortedUp className="text-red-500 w-4 h-4" />;
    if (l.includes("lower"))
      return <TiArrowSortedDown className="text-primary w-4 h-4" />;
    return null;
  };

  if (!latest) {
    return <p>No diagnostic data available.</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-5 text-primary">
      <div className="bg-custom5 p-4 rounded-xl">
        <Image
          src="/assets/images/respiratory rate@2x.png"
          alt="Profile"
          width={76}
          height={76}
          className="rounded-full shrink-0"
        />
        <h4 className="text-sm font-medium mt-3">Respiratory Rate</h4>

        <p className="text-3xl font-bold mt-1">
          {latest.respiratory_rate?.value} bpm
        </p>
        <span className="flex items-center gap-1 mt-3">
          {getTrendArrow(latest.respiratory_rate?.levels)}
          <p className="text-sm font-light">
            {latest.respiratory_rate?.levels}
          </p>
        </span>
      </div>
      <div className="bg-custom6 p-4 rounded-xl">
        <Image
          src="/assets/images/temperature@2x.png"
          alt="Profile"
          width={76}
          height={76}
          className="rounded-full shrink-0"
        />
        <h4 className="text-sm font-medium mt-3">Temperature</h4>

        <p className="text-3xl font-bold mt-1">
          {latest.temperature?.value} °F
        </p>
        <span className="flex items-center gap-1 mt-3">
          {getTrendArrow(latest.temperature?.levels)}
          <p className="text-sm font-light">{latest.temperature?.levels}</p>
        </span>
      </div>
      <div className="bg-custom7 p-4 rounded-xl">
        <Image
          src="/assets/images/HeartBPM@2x.png"
          alt="Profile"
          width={76}
          height={76}
          className="rounded-full shrink-0"
        />
        <h4 className="text-sm font-medium mt-3">Heart Rate</h4>
        <p className="text-3xl font-bold mt-1">
          {latest.heart_rate?.value} bpm
        </p>
        <span className="flex items-center gap-1 mt-3">
          {getTrendArrow(latest.heart_rate?.levels)}
          <p className="text-sm font-light">{latest.heart_rate?.levels}</p>
        </span>
      </div>
    </div>
  );
};

export default DiagnosticHistoryCards;
