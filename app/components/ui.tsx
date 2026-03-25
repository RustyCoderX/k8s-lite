import React from "react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
}

export const LoadingSpinner = ({ size = "md" }: LoadingSpinnerProps) => {
  const sizeClass = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  }[size];

  return (
    <div className={`${sizeClass} border-2 border-gray-200 border-t-blue-600 rounded-full animate-spin`} />
  );
};

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export const Header = ({ title = "Mini Kubernetes Dashboard", subtitle = "Manage and monitor containerized jobs" }: HeaderProps) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-8 px-6 rounded-lg mb-6 shadow-md">
      <h1 className="text-3xl font-bold mb-2">{title}</h1>
      <p className="text-blue-100">{subtitle}</p>
    </div>
  );
};

interface StatsProps {
  total: number;
  running: number;
  completed: number;
  failed: number;
}

export const Stats = ({ total, running, completed, failed }: StatsProps) => {
  const stats = [
    { label: "Total", value: total, color: "text-gray-600", bgColor: "bg-gray-50" },
    { label: "Running", value: running, color: "text-blue-600", bgColor: "bg-blue-50" },
    { label: "Completed", value: completed, color: "text-green-600", bgColor: "bg-green-50" },
    { label: "Failed", value: failed, color: "text-red-600", bgColor: "bg-red-50" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div key={stat.label} className={`${stat.bgColor} rounded-lg p-4 border border-gray-200`}>
          <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
          <p className={`${stat.color} text-2xl font-bold mt-1`}>{stat.value}</p>
        </div>
      ))}
    </div>
  );
};
