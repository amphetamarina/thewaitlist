
import { Configuration, OpenAIApi } from "openai";

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY
});

export const openai = new OpenAIApi(configuration);

export const getEmbeddingsForText = async (textToEmbed: string) => {
  const embeddingModel = "text-embedding-ada-002";
  const embeddingResponseData = await openai.createEmbedding({ model: embeddingModel, input: textToEmbed });
  const embeddingsResponseObject = embeddingResponseData.data;
  const embeddings = embeddingsResponseObject.data[0].embedding;
  return embeddings;
};
