import { type NextRequest } from "next/server";
import { OpenAI } from "openai-streams";

export default async function demo (req: NextRequest) {
  const { pageText, query } = await req.json();
  if (typeof pageText !== "string" || typeof query !== "string") {
    return new Response(null, { status: 400, statusText: "Did not include `query` or `pageText` parameter" });
  }
  const completionsStream = await OpenAI(
    "completions",
    {
      model: "text-davinci-003",
      prompt: `The user uploaded a PDF document. Through cosine similarity, his query: "${query}" is most closely related to the following page contents: "${pageText}".\n\nAnswer the query like you were an assistant that read the page and want to give new insights related to it:\n\n`,
      temperature: 1,
      max_tokens: 100
    }
  );

  return new Response(completionsStream);
}

export const config = {
  runtime: "edge"
};
