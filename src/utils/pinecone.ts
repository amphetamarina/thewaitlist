import { PineconeClient } from "@pinecone-database/pinecone";
import { randomUUID } from "crypto";

const getPineconeClient = async () => {
  const pineconeClient = new PineconeClient();
  const pineconeEnvironment = process.env.PINECONE_ENVIRONMENT;
  const pineconeApiKey = process.env.PINECONE_API_KEY;
  if (pineconeApiKey === undefined) throw new Error("Pinecone Api Key not defined");
  if (pineconeEnvironment === undefined) throw new Error("Pinecone Environment not defined");

  await pineconeClient.init({
    environment: pineconeEnvironment,
    apiKey: pineconeApiKey
  });

  return pineconeClient;
};

export const pineconeClient = await getPineconeClient();

export const createPineconeIndex = async (name: string) => {
  await pineconeClient.createIndex({
    createRequest: ({
      name,
      dimension: 1024,
      metric: "dotproduct"
    })
  });
  return pineconeClient.Index(name);
};

export const upsertVectors = async (vectors: any, index: any) => {
  const upsertResponse = await index.upsert({ vectors });
  return upsertResponse;
};
