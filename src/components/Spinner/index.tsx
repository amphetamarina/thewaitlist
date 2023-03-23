
import React from "react";

interface Props {
  className?: string
}

const LoadingSpinner: React.FC<Props> = ({ className }) => {
  return (
    <div className={`relative flex items-center justify-center w-12 h-12 rounded-xl border-t-2 border-b-2 border-gray-300 ${className || ""
      }`}>
      <div
        className="absolute top-0 left-0 w-6 h-6 rounded-full animate-spin-no-center border-t-2 border-r-2 border-b-2 border-gray-400"
        style={{
          animationDuration: "1.25s",
          borderBottomColor: "transparent",
          borderLeftColor: "transparent"
        }}
      ></div>
    </div>
  );
};

export default LoadingSpinner;
