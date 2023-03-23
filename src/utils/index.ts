import { PDFExtract } from "pdf.js-extract";
import similarity from "./similarity";

export const extractPdfText = (filePath: string, {}: {}) => {
  const pdfExtract = new PDFExtract();
  return new Promise((resolve, reject) => {
    pdfExtract.extract(filePath, { normalizeWhitespace: true }, (err: any, data: any) => {
      const pageContents: any[] = [];
      if (err) {
        reject(err);
      } else {
        data.pages.forEach((page: any) => {
          const lines: any = PDFExtract.utils.pageToLines(page, 2);
          const rows: any = PDFExtract.utils.extractTextRows(lines);
          const text: string = rows.map((row: any) => row.join("")).join("/n");
          pageContents.push(text);
        });
        resolve(pageContents);
      }
    });
  });
}

export const getSimilarity = (embeddedQuery: Number[], embeddings: Number[]) => {
  const result = similarity(embeddedQuery, embeddings);
  console.log('similarity:', result);
  return result;
}
