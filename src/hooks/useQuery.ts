import { useState, useCallback } from "react";
import axios from "axios";

interface QueryApiResponse {
  similarity: any
}

export const useQuery = () => {
  const [loading, setLoading] = useState(false);

  const getSimilarity = useCallback(async (query: string, embeddings: any): Promise<QueryApiResponse> => {
    setLoading(true);
    try {
      const response = await axios.post("/api/query", {
        query,
        embeddings
      }, {
        headers: { "Content-Type": "application/json" }
      });
      setLoading(false);
      return { similarity: response.data.similarity };
    } catch (error) {
      setLoading(false);
      throw error;
    }
  }, []);

  return { loading, getSimilarity };
};
