import { decode, encode } from "gpt-3-encoder";
export const tokenizer = (fileText: string, tokenLimit: number) => {
  let encodedChunks: number[] = [];
  const pageContents: string[] = [""];
  function * read (size: number) {
    while (fileText.length > 0) {
      const chunk = fileText.substr(0, size);
      fileText = fileText.substr(size);
      yield chunk;
    }
  }

  function write (chunk: Buffer) {
    const chunkArray = chunk.toString().split(" ").map((token: string) => parseInt(token));
    encodedChunks.push(...chunkArray);
    if (encodedChunks.length >= tokenLimit) {
      const decodedPage = decode(encodedChunks.slice(0, tokenLimit));
      pageContents.push(decodedPage);
      encodedChunks = [];
    }
  }

  function transform (chunk: string) {
    const encodedChunk = encode(chunk);
    return Buffer.from(encodedChunk.join(" ") + " ");
  }

  const iterator = read(1024);
  for (const chunk of iterator) {
    const transformed = transform(chunk);
    write(transformed);
  }

  return pageContents;
};
