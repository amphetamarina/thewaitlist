import React from "react";

export const RenderedText = ({ fileContentsPerPage, className }: { fileContentsPerPage: string, className: string }) => {
  return (
    <div className={className}>
      <div className="bg-white text-gray-800 rounded-t px-4 py-4">
        <p>...{fileContentsPerPage}</p>
      </div>
    </div>
  );
};
