import type { NextApiRequest, NextApiResponse } from "next";
import { getEmbeddingsForText } from "../../utils/openai";
import { createPineconeIndex, upsertVectors } from "../../utils/pinecone";
export default async function handler (
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    try {
      const document = req.body.document;
      const index = createPineconeIndex(document.name);
      const vectors: Array<{ id: string, values: Promise<number[]>, metadata: { type: any } }> = [];
      await Promise.all(document.pages.forEach(async (pageContents: string, pageNumber: number) => {
        const textToEmbed: string = Buffer.from(pageContents, "base64").toString("utf8");
        const embeddings = getEmbeddingsForText(textToEmbed);
        vectors.push({
          id: `page-${pageNumber}`,
          values: embeddings,
          metadata: {
            type: document.type
          }
        });
      }));
      await upsertVectors(vectors, index);
      res.status(200).json({ message: "Successfully created index and vectors based on embeddings" });
    } catch (error) {
      console.error("Error embedding text:", error);
      res.status(400).json({ message: "Error embedding text" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
