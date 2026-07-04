"use client";

import React from "react";
import Chart from "../lib/components/Chart";
import { mealPlanData } from "../lib/data";
import { formatDate } from "../lib/utils";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-700 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Title and caption */}
        <div className="mb-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Meal Plan Tracker
          </h1>
          <p className="mt-2 text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            Track your campus dining swipes and meal plan balance in one place.
            This dashboard combines data from your university dining system to show remaining meal swipes,
            dining dollar balance, and historical spending patterns.
          </p>
        </div>

        {/* Chart dominates the viewport */}
        <div className="mt-8">
          <Chart />
        </div>

        {/* Thin row of context */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-gray-800 pt-4">
          <span>Date range: {mealPlanData.dateRange}</span>
          <span>Last updated: {formatDate(mealPlanData.lastUpdated)}</span>
          <span>Data source: University dining system via industry analysts</span>
        </div>
      </div>
    </main>
  );
}
// tweak
