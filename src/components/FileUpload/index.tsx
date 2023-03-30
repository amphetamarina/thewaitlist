import React, { useState, useCallback } from "react";
import Image from "next/image";

interface FileUploadProps {
  onUploadSuccess?: (fileContents: any, file: File) => void
  onUploadError?: (error: any) => void
  onUpload: (formData: FormData) => Promise<any>
}

export const FileUpload: React.FC<FileUploadProps> = ({ onUploadSuccess, onUploadError, onUpload }) => {
  const [isLoading, setIsLoading] = useState(false);
  const uploadFile = useCallback(
    async (file: File) => {
      setIsLoading(true);
      const formData = new FormData();
      formData.append("file", file);
      try {
        const fileContents = await onUpload(formData);
        if (onUploadSuccess != null) {
          setIsLoading(false);
          onUploadSuccess(fileContents, file);
        }
      } catch (error) {
        if (onUploadError != null) {
          onUploadError(error);
        }
      }
      setIsLoading(false);
    },
    [onUpload, onUploadSuccess, onUploadError]
  );

  const handleDrop = useCallback(
    async (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (e.dataTransfer.items) {
        for (let i = 0; i < e.dataTransfer.items.length; i++) {
          if (e.dataTransfer.items[i].kind === "file") {
            const file = e.dataTransfer.items[i].getAsFile();
            if (file != null) {
              await uploadFile(file);
            }
          }
        }
      }
    },
    [uploadFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const renderComponent = () => {
    if (isLoading) return <Image src="/loading.svg" alt="loading" width={200} height={200}/>;
    return (
      <div
      className="
    drag-drop-zone
    border border-gray-200
    rounded-md
    py-8
    px-8
    w-full
    text-center
    text-gray-700
    text-opacity-70
    cursor-pointer
    hover:bg-gray-100
    active:bg-gray-200
    transition-all
    duration-200
    ease-in
    bg-gradient-to-br
    from-gray-200
    via-white
    to-gray-200
    shadow-inner
    shadow
  "
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
        <p
        className="
      px-4
      py-2
      text-lg
    "
      >
          Drop your 📄 here.
        </p>
      </div>);
  };

  return renderComponent();
};

