import React from "react";
import { Document, Page, pdfjs } from "react-pdf";
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

function RenderedPDF ({ pageNumber, file, className }: { pageNumber: number, file: any, className: string }) {
  return (
    <div className={className}>
      <Document file={file}>
        <Page pageNumber={pageNumber} />
      </Document>
    </div>
  );
}

export default RenderedPDF;
