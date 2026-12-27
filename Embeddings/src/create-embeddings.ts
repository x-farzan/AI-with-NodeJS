import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

import OpenAI from "openai/index.js";
const openAI = new OpenAI();
const model = "text-embedding-3-small";

// Type
export type DataWithEmbeddings = {
  input: string;
  embedding: number[];
};

// File Ops
export function loadJsonData<T>(fileName: string): T {
  const path = join(__dirname, fileName);
  const rawData = readFileSync(path, "utf8");
  return JSON.parse(rawData.toString());
}

function saveJsonData<T>(fileName: string, data: T): void {
  const path = join(__dirname, fileName);
  const dataStr = JSON.stringify(data);
  const dataBuffer = Buffer.from(dataStr, "utf8");
  writeFileSync(path, dataBuffer, "utf8");
  return console.log(`Saved data to ${fileName}`);
}

// generate embeddings
export async function generateEmbedding(input: string | string[]) {
  const modelResp = await openAI.embeddings.create({
    input,
    model,
  });

  // console.log(modelResp?.data[0]?.embedding);
  return modelResp;
}

// Main
async function main() {
  const data = loadJsonData<string[]>("data2.json");
  const embeddings = await generateEmbedding(data);
  const dataWithEmbeddings: DataWithEmbeddings[] = [];
  for (let i = 0; i < data.length; i++) {
    dataWithEmbeddings.push({
      input: data[i],
      embedding: embeddings?.data[i]?.embedding || [],
    });
  }
  saveJsonData<DataWithEmbeddings[]>(
    "data_with_embeddings2.json",
    dataWithEmbeddings,
  );
}

main()