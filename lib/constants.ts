// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

// Job polling interval (ms)
export const JOB_POLL_INTERVAL = 5000;

// Toast notification timeout (ms)
export const TOAST_TIMEOUT = 4000;

// Validation patterns
export const DOCKER_IMAGE_PATTERN = /^[a-z0-9-_.\/]+(?::[a-z0-9-_.]+)?$/i;

// Status colors
export const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  running: "bg-blue-100 text-blue-800 border-blue-300",
  completed: "bg-green-100 text-green-800 border-green-300",
  failed: "bg-red-100 text-red-800 border-red-300",
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network error. Please check your connection.",
  INVALID_INPUT: "Please provide a valid Docker image name.",
  SUBMISSION_FAILED: "Failed to submit job. Please try again.",
  FETCH_FAILED: "Failed to load jobs. Please try again.",
} as const;
