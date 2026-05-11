import { BookOpen, Dumbbell, LucideIcon, Sparkles } from "lucide-react";

export type Goal = {
  slug: "focus" | "move" | "read";
  title: string;
  description: string;
  icon: LucideIcon;
};

export const goals: Goal[] = [
  {
    slug: "focus",
    title: "Focus",
    description: "Begin one clear task with your full attention.",
    icon: Sparkles,
  },
  {
    slug: "move",
    title: "Move",
    description: "Start with one gentle action for your body.",
    icon: Dumbbell,
  },
  {
    slug: "read",
    title: "Read",
    description: "Open a page and let the first sentence count.",
    icon: BookOpen,
  },
];

export const progressStats = {
  currentStreak: 8,
  totalPromisesKept: 37,
  consistency: 86,
  strongestCategory: "Focus",
};

export const dashboardData = {
  user: {
    firstName: "Kana",
  },
  today: {
    status: "Promise kept.",
    category: "Write my book",
    completedAt: "08:42",
    message: "57 seconds completed",
  },
  currentGoal: {
    title: "Write my book",
    intention: "Touch the manuscript before the day gets loud.",
    streak: 8,
    promisesKept: 37,
    milestoneTarget: 57,
    consistency: 86,
  },
  stats: {
    currentStreak: 8,
    totalPromisesKept: 37,
    consistency: 86,
    strongestCategory: "Focus",
    bestTime: "Morning",
  },
  week: [
    { day: "M", status: "kept" },
    { day: "T", status: "kept" },
    { day: "W", status: "missed" },
    { day: "T", status: "kept" },
    { day: "F", status: "kept" },
    { day: "S", status: "kept" },
    { day: "S", status: "today" },
  ],
  categories: [
    { name: "Focus", count: 18, percentage: 49 },
    { name: "Move", count: 11, percentage: 30 },
    { name: "Read", count: 8, percentage: 21 },
  ],
  activity: [
    { date: "Today", category: "Write my book", status: "Promise kept", time: "08:42" },
    { date: "Yesterday", category: "Move daily", status: "Promise kept", time: "18:15" },
    { date: "May 2", category: "Read 10 pages", status: "Promise kept", time: "21:04" },
    { date: "May 1", category: "Write my book", status: "Missed", time: "" },
  ],
  personalGoals: [
    {
      title: "Write my book",
      category: "Create",
      promisesKept: 37,
      streak: 8,
      milestoneTarget: 57,
      isActive: true,
    },
    {
      title: "Move daily",
      category: "Move",
      promisesKept: 11,
      streak: 3,
      milestoneTarget: 57,
      isActive: false,
    },
    {
      title: "Read 10 pages",
      category: "Read",
      promisesKept: 8,
      streak: 2,
      milestoneTarget: 57,
      isActive: false,
    },
  ],
  seals: [
    { title: "First kept", description: "Your first promise completed." },
    { title: "7 starts", description: "Seven small beginnings made visible." },
    { title: "Morning starter", description: "Five promises before noon." },
    { title: "Came back", description: "Returned after missing a day." },
  ],
  reminder: {
    channel: "WhatsApp",
    phone: "+90 ••• ••• 57",
    time: "09:00",
    status: "Active",
    nextReminder: "Tomorrow 09:00",
    lastSent: "Today 08:58",
    followUpEnabled: false,
    weeklySummaryEnabled: true,
    activeDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
};
