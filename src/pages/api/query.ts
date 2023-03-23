// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { getSimilarity } from "../../utils";
import type { NextApiRequest, NextApiResponse } from "next";
import { Configuration, OpenAIApi } from "openai";
const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY
});
export default async function handler (
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    try {
      const embeddingModel = "text-embedding-ada-002";
      const { query, embeddings } = req.body;
      const openai = new OpenAIApi(configuration);
      const embeddingResponseData = await openai.createEmbedding({ model: embeddingModel, input: query });
      const embeddingsResponseObject = embeddingResponseData.data;
      const embeddedQuery = embeddingsResponseObject.data[0].embedding;
      const similarity = getSimilarity(embeddedQuery, embeddings);
      res.status(200).json({ similarity });
    } catch (error) {
      console.error("Error embedding text:", error);
      res.status(400).json({ message: "Error embedding text" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
