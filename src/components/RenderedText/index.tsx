import React from "react";

export const RenderedText = ({ fileContentsPerPage, className }: { fileContentsPerPage: string, className: string }) => {
  return (
    <div className={className}>
      <p>{fileContentsPerPage}</p>
    </div>
  );
};
