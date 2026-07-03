"use client";

import React, { useState } from "react";
import { mealPlanData, DailySpend } from "../data";
import { formatCurrency, calculatePace } from "../utils";

type Metric = "swipesRemaining" | "diningDollarsRemaining" | "swipesUsed" | "diningDollarsSpent";

const metrics: { key: Metric; label: string; color: string }[] = [
  { key: "swipesRemaining", label: "Swipes Remaining", color: "#3b82f6" },
  { key: "diningDollarsRemaining", label: "Dining Dollars Remaining", color: "#10b981" },
];

export default function Chart() {
  const [selectedMetric, setSelectedMetric] = useState<Metric>("swipesRemaining");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const { dailyHistory, swipesTotal, diningDollarsTotal } = mealPlanData;
  const daysElapsed = dailyHistory.length;
  const totalDays = 112; // ~16 weeks

  const data = dailyHistory.map((d) => d[selectedMetric]);
  const maxVal = Math.max(...data, selectedMetric === "swipesRemaining" ? swipesTotal : diningDollarsTotal);
  const minVal = Math.min(...data, 0);
  const range = maxVal - minVal || 1;

  const width = 900;
  const height = 400;
  const padding = { top: 20, right: 30, bottom: 40, left: 60 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const xScale = (i: number) => padding.left + (i / (data.length - 1)) * chartW;
  const yScale = (v: number) => padding.top + chartH - ((v - minVal) / range) * chartH;

  const pathD = data
    .map((v, i) => `${i === 0 ? "M" : "L"}${xScale(i).toFixed(1)},${yScale(v).toFixed(1)}`)
    .join(" ");

  const areaD = `${pathD} L${xScale(data.length - 1).toFixed(1)},${yScale(minVal).toFixed(1)} L${xScale(0).toFixed(1)},${yScale(minVal).toFixed(1)} Z`;

  const pace = selectedMetric === "swipesRemaining"
    ? calculatePace(mealPlanData.swipesUsed, swipesTotal, daysElapsed, totalDays)
    : calculatePace(mealPlanData.diningDollarsSpent, diningDollarsTotal, daysElapsed, totalDays);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex justify-center gap-4 mb-6">
        {metrics.map((m) => (
          <button
            key={m.key}
            onClick={() => setSelectedMetric(m.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedMetric === m.key
                ? "bg-gray-800 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const y = padding.top + chartH - frac * chartH;
            return (
              <g key={frac}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
                <text
                  x={padding.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="text-xs fill-gray-400"
                >
                  {selectedMetric.startsWith("dining")
                    ? `$${((maxVal - minVal) * frac + minVal).toFixed(0)}`
                    : Math.round((maxVal - minVal) * frac + minVal).toString()}
                </text>
              </g>
            );
          })}

          {/* Area fill */}
          <path d={areaD} fill={`${selectedMetric === "swipesRemaining" ? "#3b82f6" : "#10b981"}20`} />

          {/* Line path */}
          <path d={pathD} fill="none" stroke={selectedMetric === "swipesRemaining" ? "#3b82f6" : "#10b981"} strokeWidth="2.5" strokeLinejoin="round" />

          {/* Data dots */}
          {data.map((v, i) => (
            <circle
              key={i}
              cx={xScale(i)}
              cy={yScale(v)}
              r={hoveredIndex === i ? 6 : 3}
              fill={selectedMetric === "swipesRemaining" ? "#3b82f6" : "#10b981"}
              stroke="white"
              strokeWidth="2"
              style={{ cursor: "pointer", transition: "r 0.1s" }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          ))}

          {/* X-axis labels (sparse) */}
          {[0, Math.floor(data.length / 2), data.length - 1].map((i) => (
            <text
              key={i}
              x={xScale(i)}
              y={height - 5}
              textAnchor="middle"
              className="text-xs fill-gray-400"
            >
              {dailyHistory[i].date}
            </text>
          ))}
        </svg>

        {/* Tooltip */}
        {hoveredIndex !== null && (
          <div
            className="absolute bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg px-3 py-2 text-sm pointer-events-none"
            style={{
              left: `${(hoveredIndex / (data.length - 1)) * 100}%`,
              top: `${((maxVal - data[hoveredIndex]) / range) * 85 + 2}%`,
              transform: "translateX(-50%)",
            }}
          >
            <p className="font-semibold text-gray-800 dark:text-gray-100">
              {dailyHistory[hoveredIndex].date}
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              {selectedMetric.startsWith("dining")
                ? formatCurrency(data[hoveredIndex])
                : `${data[hoveredIndex]} swipes`}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
        <span className="font-medium">Pace:</span> You are on track to have{" "}
        <span className={pace >= 0 ? "text-emerald-500" : "text-red-500"}>
          {pace >= 0 ? `${pace}%` : `${Math.abs(pace)}% over`}
        </span>{" "}
        {selectedMetric === "swipesRemaining" ? "swipes" : "dining dollars"} remaining at semester end.
      </div>
    </div>
  );
}
