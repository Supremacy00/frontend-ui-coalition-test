"use client";
import { useGetJessicaTaylorQuery } from "@/redux/api/patientApi";
import DiagnosticHistoryCards from "../dashboard/patients/DiagnosticHistoryCards";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import { IoIosArrowDown } from "react-icons/io";

const BloodPressureChart = () => {
  const { data: patient } = useGetJessicaTaylorQuery();

  if (!patient || !Array.isArray(patient.diagnosis_history)) {
    return null;
  }

  const chartData = patient.diagnosis_history
    .slice(0, 12)
    .reverse()
    .map((entry) => ({
      name: `${entry.month.slice(0, 3)}, ${entry.year}`,
      systolic: entry.blood_pressure?.systolic?.value ?? null,
      diastolic: entry.blood_pressure?.diastolic?.value ?? null,
    }));

  return (
    <section className="space-y-6 bg-white p-5 rounded-2xl">
      <h3 className="text-2xl font-extrabold text-primary">
        Diagnosis History
      </h3>

      <div className="flex bg-custom2 rounded-xl">
        <div className="w-[75%]">
          <div className="flex justify-between items-center gap-2 p-5">
            <h3 className="text-lg font-bold ">Blood Pressure</h3>
            <span className="flex items-center space-x-3 mr-8">
              <h4 className="text-pretty font-light text-sm">Last 6 month</h4>
              <IoIosArrowDown />
            </span>
          </div>
          <ResponsiveContainer
            width="100%"
            height={270}
            className="-ml-6 -mb-6 focus:outline"
          >
            <LineChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 10, bottom: 40 }}
            >
              {[60, 80, 100, 120, 140, 160, 180].map((tick) => (
                <ReferenceLine
                  key={tick}
                  y={tick}
                  stroke="#D1D5DB"
                  strokeWidth={1}
                  ifOverflow="extendDomain"
                  label={false}
                />
              ))}

              <ReferenceLine
                x={chartData[0]?.name}
                stroke="#D1D5DB"
                strokeWidth={1}
              />
              <XAxis
                dataKey="name"
                height={40}
                interval={1}
                scale="point"
                tick={{
                  fontSize: 12,
                  dy: 10,
                  textAnchor: "middle",
                  fontWeight: 500,
                  fill: "#072635",
                }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                ticks={[60, 80, 100, 120, 140, 160, 180]}
                tick={{ fontSize: 12, fontWeight: 500, fill: "#072635" }}
              />
              <Tooltip
                contentStyle={{
                  background: "white",
                  borderRadius: "8px",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  border: "none",
                }}
              />
              <Line
                type="monotone"
                dataKey="systolic"
                stroke="#e66fd2"
                strokeWidth={2}
                dot={{ stroke: "#e66fd2", fill: "#e66fd2", r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="diastolic"
                stroke="#8c6fe6"
                strokeWidth={2}
                dot={{ stroke: "#8c6fe6", fill: "#8c6fe6", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <section className="w-[25%] space-y-4 pt-5 -ml-5 text-primary">
          <div>
            <span className="flex items-center gap-1">
              <span className="bg-custom3 p-1.5 rounded-full inline-block" />
              <h4 className="text-sm font-bold">Systolic</h4>
            </span>
            <p className="text-[22px] font-bold my-1.5">
              {patient.diagnosis_history[0].blood_pressure?.systolic?.value}{" "}
            </p>
            <span className="flex items-center gap-1">
              <TiArrowSortedUp className="w-4 h-4" />
              <p className="text-sm font-light">
                {patient.diagnosis_history[0].blood_pressure?.systolic?.levels}
              </p>
            </span>
          </div>
          <div className="w-full h-[1px] bg-gray-300" />
          <div>
            <span className="flex items-center gap-1">
              <span className="bg-custom4 p-1.5 rounded-full inline-block" />
              <h4 className="text-sm font-bold ">Diastolic</h4>
            </span>
            <p className="text-[22px] font-bold my-1.5">
              {patient.diagnosis_history[0].blood_pressure?.diastolic?.value}{" "}
            </p>
            <span className="flex items-center gap-1">
              <TiArrowSortedDown className="w-4 h-4" />
              <p className="text-sm font-light ">
                {patient.diagnosis_history[0].blood_pressure?.diastolic?.levels}
              </p>
            </span>
          </div>
        </section>
      </div>
      <DiagnosticHistoryCards patient={patient} />
    </section>
  );
};
export default BloodPressureChart;
