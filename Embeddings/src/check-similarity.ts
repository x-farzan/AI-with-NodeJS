import { DataWithEmbeddings, generateEmbedding, loadJsonData } from "./create-embeddings";

//        ### Similarity Functions ###
// Formula: A.B = A1B1 + A2B2 + ... + AnBn
async function dotProduct(a: number[], b: number[]): Promise<number> {
  return a.map((value, index) => value * b[index]).reduce((a, b) => a + b, 0);
}

// Formula: ||A|| = sqrt(A1^2 + A2^2 + ... + An^2), ||B|| = sqrt(B1^2 + B2^2 + ... + Bn^2)
async function cosineSimilarity(a: number[], b: number[]): Promise<number> {
  const dotProd = await dotProduct(a, b);
  const magnitudeA = Math.sqrt(await dotProduct(a, a));
  const magnitudeB = Math.sqrt(await dotProduct(b, b));
  return dotProd / (magnitudeA * magnitudeB);
}

//        ### Main Function ###
// inp: string => similarity string. If animal passed, it will see to which data (dog, cat, fly, spider) it is close to.
async function main(inp: string) {
  const similarities: {
    input: string;
    similarity: number;
  }[] = [];

  const input: string = inp;
  const inputEmbedding = await generateEmbedding(input); // Generates embedding for passed input string
  const dataWithEmbeddings = loadJsonData<DataWithEmbeddings[]>(
    "data_with_embeddings2.json",
  );

  // We can use any soimilarity model, dot product or cosine similarity. Here we are using cosine similarity.
  for (const entry of dataWithEmbeddings) {
    const similarity = await cosineSimilarity(
      inputEmbedding?.data[0]?.embedding || [],
      entry.embedding,
    );
    similarities.push({
      input: entry.input,
      similarity: similarity,
    });
  }
  console.log(`Similarity of ${input} with:`);
  const sortedSimilarities = similarities.sort(
    (a, b) => b.similarity - a.similarity,
  );
  for (const entry of sortedSimilarities) {
    console.log(`${entry.input}: ${entry.similarity}`);
  }
}

main(`How old is Farzan?`);
