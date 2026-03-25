import React from "react";

interface ToastProps {
  message: string;
  type: "success" | "error" | "info";
  onClose: () => void;
}

export const Toast = ({ message, type, onClose }: ToastProps) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = {
    success: "bg-green-50 border-green-200",
    error: "bg-red-50 border-red-200",
    info: "bg-blue-50 border-blue-200",
  }[type];

  const textColor = {
    success: "text-green-800",
    error: "text-red-800",
    info: "text-blue-800",
  }[type];

  const iconBg = {
    success: "bg-green-100",
    error: "bg-red-100",
    info: "bg-blue-100",
  }[type];

  const icon = {
    success: "✓",
    error: "✕",
    info: "ℹ",
  }[type];

  return (
    <div className={`fixed bottom-4 right-4 p-4 border ${bgColor} rounded-lg shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-300`}>
      <div className="flex items-center gap-3">
        <div className={`${iconBg} rounded-full w-8 h-8 flex items-center justify-center ${textColor} font-bold text-sm`}>
          {icon}
        </div>
        <p className={textColor}>{message}</p>
      </div>
    </div>
  );
};
