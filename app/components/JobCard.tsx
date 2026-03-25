import React from "react";
import { Job } from "@/lib/types";

interface JobCardProps {
  job: Job;
  onRefresh?: () => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "running":
      return "bg-blue-100 text-blue-800 border-blue-300";
    case "completed":
      return "bg-green-100 text-green-800 border-green-300";
    case "failed":
      return "bg-red-100 text-red-800 border-red-300";
    case "pending":
      return "bg-yellow-100 text-yellow-800 border-yellow-300";
    default:
      return "bg-gray-100 text-gray-800 border-gray-300";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "running":
      return "⟳";
    case "completed":
      return "✓";
    case "failed":
      return "✕";
    case "pending":
      return "⋯";
    default:
      return "?";
  }
};

export const JobCard = ({ job }: JobCardProps) => {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg break-all">{job.image}</h3>
          <p className="text-sm text-gray-500 mt-1">ID: {job.id.slice(0, 12)}...</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium border inline-flex items-center gap-1 whitespace-nowrap ${getStatusColor(
            job.status
          )}`}
        >
          <span>{getStatusIcon(job.status)}</span>
          {job.status}
        </span>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Created:</span>
          <span>{formatDate(job.createdAt)}</span>
        </div>
        <div className="flex justify-between">
          <span>Updated:</span>
          <span>{formatDate(job.updatedAt)}</span>
        </div>
        {job.containerId && (
          <div className="flex justify-between">
            <span>Container ID:</span>
            <span className="font-mono text-xs">{job.containerId.slice(0, 12)}</span>
          </div>
        )}
        {job.error && <div className="text-red-600 mt-2 p-2 bg-red-50 rounded">Error: {job.error}</div>}
      </div>
    </div>
  );
};
