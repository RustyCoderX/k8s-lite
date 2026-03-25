import React from "react";
import { getImageValidationMessage, isOfficialImage } from "@/lib/imageValidation";

interface JobFormProps {
  onSubmit: (image: string) => Promise<void>;
  isLoading?: boolean;
}

export const JobForm = ({ onSubmit, isLoading = false }: JobFormProps) => {
  const [image, setImage] = React.useState("");
  const [error, setError] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedImage = image.trim();
    
    // Validate image
    const validationError = getImageValidationMessage(trimmedImage);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await onSubmit(trimmedImage);
      setImage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit job");
    }
  };

  const isValidImage = image.trim() ? isOfficialImage(image) : true;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Submit New Job</h2>

      <div className="space-y-3">
        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
            Official Docker Image
          </label>
          <div className="relative">
            <input
              id="image"
              type="text"
              placeholder="e.g., nginx:latest, ubuntu:22.04"
              value={image}
              onChange={(e) => {
                setImage(e.target.value);
                setError("");
              }}
              disabled={isLoading}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition text-gray-900 bg-white placeholder-gray-400 disabled:bg-gray-50 disabled:text-gray-500 ${
                image.trim() && !isValidImage 
                  ? "border-red-300 focus:ring-red-500" 
                  : "border-gray-300 focus:ring-blue-500"
              }`}
            />
            {image.trim() && isValidImage && (
              <div className="absolute right-3 top-2.5 text-green-600 text-xl">✓</div>
            )}
            {image.trim() && !isValidImage && (
              <div className="absolute right-3 top-2.5 text-red-600 text-xl">✕</div>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">Only official Docker images are allowed</p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || !isValidImage || !image.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <span className="animate-spin">⟳</span>
              Submitting...
            </>
          ) : (
            <>
              <span>↗</span>
              Submit Job
            </>
          )}
        </button>
      </div>
    </form>
  );
};
