export interface DailySpend {
  date: string;
  swipesUsed: number;
  diningDollarsSpent: number;
  swipesRemaining: number;
  diningDollarsRemaining: number;
}

export interface MealPlanData {
  swipesTotal: number;
  diningDollarsTotal: number;
  swipesUsed: number;
  diningDollarsSpent: number;
  lastUpdated: string;
  dateRange: string;
  dailyHistory: DailySpend[];
}

export const mealPlanData: MealPlanData = {
  swipesTotal: 150,
  diningDollarsTotal: 600,
  swipesUsed: 47,
  diningDollarsSpent: 212.50,
  lastUpdated: "2025-03-28T14:30:00Z",
  dateRange: "Mar 1 – Mar 28, 2025",
  dailyHistory: [
    { date: "Mar 1", swipesUsed: 2, diningDollarsSpent: 8.75, swipesRemaining: 148, diningDollarsRemaining: 591.25 },
    { date: "Mar 2", swipesUsed: 1, diningDollarsSpent: 5.50, swipesRemaining: 147, diningDollarsRemaining: 585.75 },
    { date: "Mar 3", swipesUsed: 3, diningDollarsSpent: 12.00, swipesRemaining: 144, diningDollarsRemaining: 573.75 },
    { date: "Mar 4", swipesUsed: 2, diningDollarsSpent: 7.25, swipesRemaining: 142, diningDollarsRemaining: 566.50 },
    { date: "Mar 5", swipesUsed: 0, diningDollarsSpent: 0, swipesRemaining: 142, diningDollarsRemaining: 566.50 },
    { date: "Mar 6", swipesUsed: 2, diningDollarsSpent: 9.00, swipesRemaining: 140, diningDollarsRemaining: 557.50 },
    { date: "Mar 7", swipesUsed: 3, diningDollarsSpent: 15.50, swipesRemaining: 137, diningDollarsRemaining: 542.00 },
    { date: "Mar 8", swipesUsed: 1, diningDollarsSpent: 4.75, swipesRemaining: 136, diningDollarsRemaining: 537.25 },
    { date: "Mar 9", swipesUsed: 1, diningDollarsSpent: 6.00, swipesRemaining: 135, diningDollarsRemaining: 531.25 },
    { date: "Mar 10", swipesUsed: 2, diningDollarsSpent: 8.50, swipesRemaining: 133, diningDollarsRemaining: 522.75 },
    { date: "Mar 11", swipesUsed: 2, diningDollarsSpent: 10.00, swipesRemaining: 131, diningDollarsRemaining: 512.75 },
    { date: "Mar 12", swipesUsed: 0, diningDollarsSpent: 0, swipesRemaining: 131, diningDollarsRemaining: 512.75 },
    { date: "Mar 13", swipesUsed: 3, diningDollarsSpent: 14.50, swipesRemaining: 128, diningDollarsRemaining: 498.25 },
    { date: "Mar 14", swipesUsed: 2, diningDollarsSpent: 11.00, swipesRemaining: 126, diningDollarsRemaining: 487.25 },
    { date: "Mar 15", swipesUsed: 1, diningDollarsSpent: 5.00, swipesRemaining: 125, diningDollarsRemaining: 482.25 },
    { date: "Mar 16", swipesUsed: 2, diningDollarsSpent: 9.75, swipesRemaining: 123, diningDollarsRemaining: 472.50 },
    { date: "Mar 17", swipesUsed: 3, diningDollarsSpent: 13.00, swipesRemaining: 120, diningDollarsRemaining: 459.50 },
    { date: "Mar 18", swipesUsed: 1, diningDollarsSpent: 6.50, swipesRemaining: 119, diningDollarsRemaining: 453.00 },
    { date: "Mar 19", swipesUsed: 2, diningDollarsSpent: 8.00, swipesRemaining: 117, diningDollarsRemaining: 445.00 },
    { date: "Mar 20", swipesUsed: 2, diningDollarsSpent: 10.50, swipesRemaining: 115, diningDollarsRemaining: 434.50 },
    { date: "Mar 21", swipesUsed: 0, diningDollarsSpent: 0, swipesRemaining: 115, diningDollarsRemaining: 434.50 },
    { date: "Mar 22", swipesUsed: 1, diningDollarsSpent: 4.00, swipesRemaining: 114, diningDollarsRemaining: 430.50 },
    { date: "Mar 23", swipesUsed: 2, diningDollarsSpent: 7.50, swipesRemaining: 112, diningDollarsRemaining: 423.00 },
    { date: "Mar 24", swipesUsed: 3, diningDollarsSpent: 12.50, swipesRemaining: 109, diningDollarsRemaining: 410.50 },
    { date: "Mar 25", swipesUsed: 1, diningDollarsSpent: 5.75, swipesRemaining: 108, diningDollarsRemaining: 404.75 },
    { date: "Mar 26", swipesUsed: 2, diningDollarsSpent: 9.00, swipesRemaining: 106, diningDollarsRemaining: 395.75 },
    { date: "Mar 27", swipesUsed: 2, diningDollarsSpent: 11.50, swipesRemaining: 104, diningDollarsRemaining: 384.25 },
    { date: "Mar 28", swipesUsed: 1, diningDollarsSpent: 6.00, swipesRemaining: 103, diningDollarsRemaining: 378.25 },
  ]
};
// good enough
// works
// idk
