import { type NextApiRequest, type NextApiResponse } from "next";
import formidable from "formidable";
import fs from "fs";
import { promisify } from "util";
import { extractPdfText, tokenize } from "../../utils/index";

const readFileAsync = promisify(fs.readFile);

interface ExtractedText {
  fileContents: string[] | unknown
  type: string | unknown
}

const extractTextFromFile = async (filepath: string, mimetype: string | undefined) => {
  const result: ExtractedText = { fileContents: "", type: "" };
  if (mimetype === "application/pdf") {
    result.fileContents = await extractPdfText(filepath, {});
    result.type = "pdf";
  } else {
    const file = await readFileAsync(filepath, "utf8");
    result.type = "text";
    result.fileContents = await tokenize(file, 8000);
  }
  return result;
};

const preprocess = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === "POST") {
    try {
      const parser = new formidable.IncomingForm();
      parser.parse(req, async (err, _fields, files) => {
        if (err) {
          console.error("Error parsing form data:", err);
          res.status(400).json({ message: "Error parsing form data" });
        } else {
          const file = JSON.parse(JSON.stringify(files.file));
          const result = await extractTextFromFile(file.filepath, file.mimetype);
          res.status(200).json(result);
        }
      });
    } catch (error) {
      console.error("Error processing file:", error);
      res.status(400).json({ message: "Error processing file" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
};
export const config = {
  api: {
    bodyParser: false
  }
};

export default preprocess;
