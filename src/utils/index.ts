import { PDFExtract } from "pdf.js-extract";
import similarity from "./similarity";
import { encoder } from "./encoder";
import { decode } from "gpt-3-encoder";

export const extractPdfText = async (filePath: string, {}: {}) => {
  const pdfExtract = new PDFExtract();
  return await new Promise((resolve, reject) => {
    pdfExtract.extract(filePath, { normalizeWhitespace: true }, (err: any, data: any) => {
      const pageContents: any[] = [];
      if (err !== undefined && err !== null) {
        reject(err);
      } else {
        data.pages.forEach((page: any) => {
          // @ts-expect-error utils is not defined in type
          const lines: any = PDFExtract.utils.pageToLines(page, 2);
          // @ts-expect-error utils is not defined in type
          const rows: any = PDFExtract.utils.extractTextRows(lines);
          const text: string = rows.map((row: any) => row.join("")).join("/n");
          pageContents.push(text);
        });
        resolve(pageContents);
      }
    });
  });
};

export const tokenize = async (text: string, tokenLimit: number) => {
  const result = new Promise((resolve, reject) => {
    const encoderEmitter = encoder(text, tokenLimit);
    const pageContents: string[] = [""];
    encoderEmitter.on("data", (data: any) => {
      pageContents.push(data);
    });

    encoderEmitter.on("end", () => {
      resolve(pageContents);
    });

    encoderEmitter.on("error", (error: any) => {
      reject(error);
    });
  });
  return await result;
};

export const getSimilarity = (embeddedQuery: number[], embeddings: number[]) => {
  const result = similarity(embeddedQuery, embeddings);
  return result;
};
