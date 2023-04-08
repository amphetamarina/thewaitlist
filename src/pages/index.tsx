/* eslint-disable max-len */
import Head from "next/head";
import { StreamingText, useTextBuffer } from "nextjs-openai";
import { useRef, useState } from "react";
import { Desktop, Noteblock } from "../components";

export default function Home () {
  const queryRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [data, setData] = useState({ query: "", pageText: "" });

  const { buffer, refresh } = useTextBuffer({
    url: "/api/completions",
    throttle: 100,
    method: "POST",
    data
  });

  // const handleSubmit = async () => {
  //   setIsLoading(true);
  //   const query = (queryRef.current != null) ? queryRef.current.value : "";
  //   const similarities = await Promise.all(embeddingsPerPage.map(async ({ embeddings }: any, itemNumber: number) => {
  //     const queryResult = await getSimilarity(query, embeddings.data.embeddings);
  //     const pageNumber = itemNumber + 1;
  //     return { page: pageNumber, similarity: queryResult.similarity };
  //   }));
  //   const maxSimilarity = similarities.reduce((prev, current) => (prev.similarity > current.similarity ? prev : current));
  //   if (maxSimilarity !== null) {
  //     setPage(maxSimilarity.page);
  //     setData({ query, pageText: fileContents[maxSimilarity.page - 1] });
  //     refresh();
  //   }
  //   setIsLoading(false);
  // };

  return (
    <>
      <Head>
        <title>TheWaitList.lol</title>
      </Head>

      <Desktop>
        {data.pageText !== "" && <div className="absolute inset-x-0 top-0 transform translate-y-14 px-50 bg-neon-yellow bg-opacity-40 text-left rounded-lg shadow-lg text-black">
          <StreamingText buffer={buffer} className="px-5 py-5" />
          </div>}
      </Desktop>
    </>
  );
}
