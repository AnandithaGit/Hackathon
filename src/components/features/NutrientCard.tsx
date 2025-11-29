import React from "react";

export default function NutrientCard({ intake }: any) {
  const percentage = Math.min(100, Math.round((intake.current / intake.required) * 100));

  const colors = {
    deficient: "bg-red-500",
    adequate: "bg-yellow-500",
    optimal: "bg-green-500",
    excess: "bg-purple-500",
  };

  const bgColors = {
    deficient: "from-red-50 to-red-100",
    adequate: "from-yellow-50 to-yellow-100",
    optimal: "from-green-50 to-green-100",
    excess: "from-purple-50 to-purple-100",
  };

  return (
    <div
      className={`rounded-xl shadow-md p-5 bg-gradient-to-br ${bgColors[intake.status]} transition-all hover:scale-[1.02]`}
    >
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold">{intake.nutrient.name}</h2>
        <span
          className={`text-xs px-2 py-1 rounded-full text-white ${colors[intake.status]}`}
        >
          {intake.status.toUpperCase()}
        </span>
      </div>

      <div className="text-sm text-gray-600 mb-2">
        {intake.current} / {intake.required} {intake.nutrient.unit}
      </div>

      <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
        <div
          style={{ width: `${percentage}%` }}
          className={`h-full transition-all duration-500 rounded-full ${colors[intake.status]}`}
        ></div>
      </div>
    </div>
  );
}
