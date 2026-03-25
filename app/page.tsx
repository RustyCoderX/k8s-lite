"use client";

import { useState, useEffect, useCallback } from "react";
import { Job, JobsResponse, JobSubmitResponse } from "@/lib/types";
import { JobForm } from "./components/JobForm";
import { JobList } from "./components/JobList";
import { Toast } from "./components/Toast";
import { Header, Stats } from "./components/ui";
import { AllowedImagesInfo } from "./components/AllowedImagesInfo";
import { apiClient, ApiError } from "@/lib/api";
import { JOB_POLL_INTERVAL } from "@/lib/constants";

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [jobsError, setJobsError] = useState<string>();
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  // Fetch jobs list
  const fetchJobs = useCallback(async () => {
    try {
      setIsLoadingJobs(true);
      setJobsError(undefined);

      const data = await apiClient.get<JobsResponse>("/api/jobs");
      
      if (data.success && data.data) {
        setJobs(Array.isArray(data.data) ? data.data : []);
      } else {
        setJobs([]);
      }
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : error instanceof Error
          ? error.message
          : "Failed to load jobs";
      
      setJobsError(message);
      console.error("Error fetching jobs:", error);
    } finally {
      setIsLoadingJobs(false);
    }
  }, []);

  // Initial fetch and auto-refresh
  useEffect(() => {
    fetchJobs();
    const interval = setInterval(fetchJobs, JOB_POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchJobs]);

  // Submit job
  const handleSubmitJob = async (image: string) => {
    try {
      setIsSubmitting(true);

      const response = await apiClient.post<JobSubmitResponse>("/api/jobs", [
        { image },
      ]);

      if (response.success) {
        showToast(`Job submitted successfully for ${image}`, "success");
        await fetchJobs();
      } else {
        throw new Error(response.error || "Failed to submit job");
      }
    } catch (error) {
      const errorMessage =
        error instanceof ApiError
          ? error.message
          : error instanceof Error
          ? error.message
          : "Failed to submit job";

      showToast(errorMessage, "error");
      throw new Error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show toast notification
  const showToast = (message: string, type: "success" | "error" | "info") => {
    setToast({ message, type });
  };

  // Calculate stats
  const stats = {
    total: jobs.length,
    running: jobs.filter((j) => j.status === "running").length,
    completed: jobs.filter((j) => j.status === "completed").length,
    failed: jobs.filter((j) => j.status === "failed").length,
  };

  return (
    <main className="min-h-full bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header />

        {jobs.length > 0 && (
          <Stats
            total={stats.total}
            running={stats.running}
            completed={stats.completed}
            failed={stats.failed}
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <JobForm onSubmit={handleSubmitJob} isLoading={isSubmitting} />
            <AllowedImagesInfo />
          </div>
          <div className="lg:col-span-2">
            <JobList
              jobs={jobs}
              isLoading={isLoadingJobs}
              error={jobsError}
              onRefresh={fetchJobs}
            />
          </div>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </main>
  );
}