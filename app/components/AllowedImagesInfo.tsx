import React from "react";
import { VERIFIED_OFFICIAL_IMAGES } from "@/lib/imageValidation";

export const AllowedImagesInfo = () => {
  const [showAll, setShowAll] = React.useState(false);
  
  const categories = {
    "Web Servers": ["nginx", "httpd", "caddy"],
    "Databases": ["postgres", "mysql", "mariadb", "mongodb", "redis"],
    "Languages": ["python", "node", "ruby", "java", "golang", "php"],
    "Operating Systems": ["ubuntu", "debian", "alpine"],
    "Other": ["rabbitmq", "prometheus", "grafana"],
  };

  const displayedImages = showAll ? VERIFIED_OFFICIAL_IMAGES : VERIFIED_OFFICIAL_IMAGES.slice(0, 8);

  return (
    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <div className="flex items-start gap-3">
        <div className="text-blue-600 text-xl mt-0.5">ℹ</div>
        <div className="flex-1">
          <h3 className="font-semibold text-blue-900 text-sm mb-2">Allowed Official Images</h3>
          <div className="flex flex-wrap gap-2 mb-3">
            {displayedImages.slice(0, 8).map((img) => (
              <span
                key={img}
                className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium"
              >
                {img}
              </span>
            ))}
            {!showAll && VERIFIED_OFFICIAL_IMAGES.length > 8 && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                +{VERIFIED_OFFICIAL_IMAGES.length - 8} more
              </span>
            )}
          </div>
          {!showAll && (
            <button
              onClick={() => setShowAll(true)}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium"
            >
              Show all {VERIFIED_OFFICIAL_IMAGES.length} images →
            </button>
          )}
          {showAll && (
            <>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {VERIFIED_OFFICIAL_IMAGES.map((img) => (
                  <span
                    key={img}
                    className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium"
                  >
                    {img}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setShowAll(false)}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                ← Show less
              </button>
            </>
          )}
          <p className="text-xs text-blue-700 mt-2">
            Add a version tag like <code className="bg-blue-200 px-1 rounded">nginx:latest</code> or{" "}
            <code className="bg-blue-200 px-1 rounded">ubuntu:22.04</code>
          </p>
        </div>
      </div>
    </div>
  );
};
