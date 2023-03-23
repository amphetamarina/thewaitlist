import { type NextApiRequest, type NextApiResponse } from "next";
import formidable from "formidable";
import { extractPdfText } from "../../utils";

const preprocess = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === "POST") {
    try {
      const parser = new formidable.IncomingForm();
      parser.parse(req, async (err, fields, files) => {
        if (err) {
          console.error("Error parsing form data:", err);
          res.status(400).json({ message: "Error parsing form data" });
          return;
        }
        const file = JSON.parse(JSON.stringify(files.file));
        const pageContents = await extractPdfText(file.filepath, {});
        res.status(200).json({ pageContents });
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
