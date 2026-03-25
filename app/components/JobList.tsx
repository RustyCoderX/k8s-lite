import React from "react";
import { Job } from "@/lib/types";
import { JobCard } from "./JobCard";

interface JobListProps {
  jobs: Job[];
  isLoading: boolean;
  error?: string;
  onRefresh?: () => void;
}

export const JobList = ({ jobs, isLoading, error, onRefresh }: JobListProps) => {
  if (error) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="text-center">
          <p className="text-red-600 font-medium mb-4">{error}</p>
          {onRefresh && (
            <button
              onClick={onRefresh}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition inline-flex items-center gap-2"
            >
              <span>↻</span>
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="text-center">
          <div className="inline-block text-3xl animate-spin mb-3">⟳</div>
          <p className="text-gray-600">Loading jobs...</p>
        </div>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <p className="text-gray-500 text-lg">No jobs submitted yet</p>
        <p className="text-gray-400 text-sm mt-1">Submit your first Docker job above to get started</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900">
          Recent Jobs ({jobs.length})
        </h2>
        {onRefresh && (
          <button
            onClick={onRefresh}
            className="text-gray-600 hover:text-gray-900 transition p-1"
            title="Refresh jobs"
          >
            ↻
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
};
