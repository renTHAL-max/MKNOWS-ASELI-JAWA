"use client";
import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaClock, FaBuilding, FaUsers, FaSmile } from "react-icons/fa";

export default function StatisticCard({
  value,
  label,
  description,
  iconType,
}: {
  value: number;
  label: string;
  description: string;
  iconType: "experience" | "inhouse" | "public" | "happy";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const iconMap = {
    experience: <FaClock className="text-[#70B946] text-2xl" />,
    inhouse:    <FaBuilding className="text-[#70B946] text-2xl" />,
    public:     <FaUsers className="text-[#70B946] text-2xl" />,
    happy:      <FaSmile className="text-[#70B946] text-2xl" />,
  };

  return (
    <div
      ref={ref}
      className="bg-white rounded-2xl p-6 w-[220px] border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center"
    >
      {/* Icon */}
      <div className="bg-[#E8F5E9] p-3 rounded-full inline-flex mb-4">
        {iconMap[iconType]}
      </div>

      {/* Number */}
      <h3 className="text-[#02353C] text-4xl font-extrabold font-montserrat">
        {inView ? <CountUp end={value} duration={2} separator="," /> : "0"}
        <span className="text-[#70B946]">+</span>
      </h3>

      {/* Label */}
      <p className="text-[#02353C] text-sm font-bold font-montserrat mt-1">
        {label}
      </p>

      {/* Description */}
      <p className="text-gray-400 text-xs font-montserrat mt-0.5">
        {description}
      </p>
    </div>
  );
}
