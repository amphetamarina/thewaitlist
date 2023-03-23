import { useState, useCallback } from "react";
import axios from "axios";

interface EmbeddingApiResponse {
  embeddings: any
}

export const useEmbedding = () => {
  const [loading, setLoading] = useState(false);

  const getEmbeddings = useCallback(async (page: string): Promise<EmbeddingApiResponse> => {
    setLoading(true);
    try {
      const response = await axios.post("/api/embedding", {
        page: Buffer.from(page, "utf8").toString("base64")
      }, {
        headers: { "Content-Type": "application/json" }
      });
      setLoading(false);
      return { embeddings: response };
    } catch (error) {
      setLoading(false);
      throw error;
    }
  }, []);

  return { loading, getEmbeddings };
};
