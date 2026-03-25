export interface Job {
  id: string;
  image: string;
  status: "pending" | "running" | "completed" | "failed";
  createdAt: string;
  updatedAt: string;
  containerId?: string;
  error?: string;
}

export interface JobSubmitPayload {
  image: string;
  name?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface JobsResponse extends ApiResponse {
  data?: Job[];
}

export interface JobSubmitResponse extends ApiResponse {
  data?: Job;
}
