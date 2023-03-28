import { Transform, Readable, Writable } from "stream";
import { decode, encode } from "gpt-3-encoder";
import { EventEmitter } from "events";

export const encoder = (fileText: string, tokenLimit: number) => {
  const emitter = new EventEmitter();
  let encodedChunks: any[] = [];

  const readable = new Readable({
    read (size) {
      const chunk = fileText.substr(0, size);
      fileText = fileText.substr(size);
      this.push(chunk || null);
    }
  });

  const writable = new Writable({
    write (chunk, _encoding, callback) {
      const chunkArray = chunk.toString().split(" ").map((token: string) => parseInt(token));
      encodedChunks.push(...chunkArray);
      console.log(encodedChunks.length);
      if (encodedChunks.length >= tokenLimit) {
        const decodedPage = decode(encodedChunks.slice(0, tokenLimit));
        emitter.emit("data", decodedPage);
        encodedChunks = [];
      }
      callback();
    }
  });

  const encoderTransform = new Transform({
    transform (chunk, _encoding, callback) {
      const encodedChunk = encode(chunk.toString());
      this.push(Buffer.from(encodedChunk.join(" ") + " "));
      callback();
    }
  });

  readable.pipe(encoderTransform).pipe(writable);

  writable.on("finish", () => {
    emitter.emit("end");
  });

  return emitter;
};
