import type { NextApiRequest, NextApiResponse } from 'next'
import { Configuration, OpenAIApi } from "openai";

export default async function edits (req: NextApiRequest, res: NextApiResponse) {
  const { pageText } = req.body;
  if (typeof pageText !== "string") {
    return new Response(null, { status: 400, statusText: "Did not `pageText` parameter" });
  }
  const configuration = new Configuration({
    apiKey: process.env.OPENAI_API_KEY
  });
  const openai = new OpenAIApi(configuration);
  const response = await openai.createEdit({
    model: "text-davinci-edit-001",
    input: JSON.stringify(pageText),
    instruction: "Format the text to be more readable. Exclude any markdown or other formatting.",
    temperature: 0.2
  });
  res.status(200).json({ pageText: response.data.choices[0].text });
}
