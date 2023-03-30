/* eslint-disable max-len */
import Head from "next/head";
import Image from "next/image";
import { useEmbedding, useQuery } from "../hooks";
import { StreamingText, useTextBuffer } from "nextjs-openai";
import { useRef, useState } from "react";
import axios from "axios";
import { RenderedPDF, RenderedText, FileUpload } from "../components";

export default function Home () {
  const queryRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileType, setFileType] = useState<string>("");
  const [pageContents, setPageContents] = useState<string>("");
  const [fileContents, setFileContents] = useState<string[]>([]);
  const [data, setData] = useState({ query: "", pageText: "" });
  const { getEmbeddings } = useEmbedding();
  const { getSimilarity } = useQuery();
  const [page, setPage] = useState<number>(0);
  const [embeddingsPerPage, setEmbeddingsPerPage] = useState<any>(null);

  const { buffer, refresh } = useTextBuffer({
    url: "/api/completions",
    throttle: 100,
    method: "POST",
    data
  });

  const handleUpload = async (formData: FormData) => {
    const response = await axios.post("/api/preprocess", formData);
    setFileType(response.data.type);
    setFileContents(response.data.fileContents);
    if (response.data.type !== "pdf") {
      //TODO: fix prompt, too delayed and still not formatted
      // const pageContents = await formatPageContents(response.data.fileContents[1]);
      setPageContents(response.data.fileContents[1]);
    }
    return response.data.fileContents;
  };

  const handleSubmit = async () => {
    const query = (queryRef.current != null) ? queryRef.current.value : "";
    const similarities = await Promise.all(embeddingsPerPage.map(async ({ embeddings }: any, itemNumber: number) => {
      const queryResult = await getSimilarity(query, embeddings.data.embeddings);
      const pageNumber = itemNumber + 1;
      return { page: pageNumber, similarity: queryResult.similarity };
    }));
    const maxSimilarity = similarities.reduce((prev, current) => (prev.similarity > current.similarity ? prev : current));
    if (maxSimilarity !== null) {
      setPage(maxSimilarity.page);
      setData({ query, pageText: fileContents[maxSimilarity.page - 1] });
      refresh();
    }
  };

  const formatPageContents = async (text: string) => {
    const formattedPageResponse = await axios.post("/api/edits", { pageText: text });
    return formattedPageResponse.data.pageText;
  };

  const handleUploadSuccess = async (fileContents, file: File) => {
    setFile(file);
    const content = await Promise.all(fileContents.map(async (page: string) => {
      const embeddingsData = await getEmbeddings(page);
      return { embeddings: embeddingsData.embeddings, page };
    }));
    setEmbeddingsPerPage(content);
    setPage(1);
  };

  return (
    <>
      <Head>
        <title>Longinus</title>
      </Head>

      <main className="bg-gradient-to-r dark:from-gray-800 dark:to-gray-900">
        <div className="flex flex-col items-center space-y-8">
          {(embeddingsPerPage === null) && <Image className="max-w-full mx-auto border-2 border-gray-500 rounded-md shadow-lg p-1 bg-white object-cover" src="/longinus.png" alt="Longinus" width={200} height={200} />}
          {(pageContents === null || fileContents.length === 0) && <FileUpload onUpload={handleUpload} onUploadSuccess={handleUploadSuccess} />}
          {(fileContents !== null && fileType === "pdf") && <RenderedPDF className="py-10" pageNumber={page} file={file} />}
          {(pageContents !== null && fileType === "text") && <RenderedText className="py-10" fileContentsPerPage={pageContents} />}
          {(embeddingsPerPage !== null) &&
            <div className="absolute top-0 flex flex-row items-center space-x-2">
              <input
                className="bg-white focus:outline-none focus:shadow-outline border border-gray-300 rounded-lg py-2 px-4 block w-full appearance-none leading-normal"
                ref={queryRef}
                autoComplete="off"
                defaultValue={""}
                placeholder="Ask anything..."
              />
              <button
                className="bg-gradient-to-br from-blue-800 to-blue-700 relative py-2 px-6 text-white font-semibold text-lg border border-blue-600 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
                onClick={handleSubmit}
              >
                Submit
              </button>
            </div>
          }
          {data.pageText !== "" && <div className="absolute inset-x-0 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-800 bg-opacity-40 dark:bg-opacity-60 backdrop-blur-md px-15 py-4 mx-auto text-center rounded-lg shadow-lg text-white">
            <StreamingText buffer={buffer} />
          </div>}
        </div>
      </main>
    </>
  );
}
