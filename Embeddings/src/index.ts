import OpenAI from "openai/index.js";
const openAI = new OpenAI();
const model = "text-embedding-3-small"

// generate embeddings
async function generateEmbedding(input: string) {
  const modelResp = await openAI.embeddings.create({
    input,
    model,
  });

console.log(modelResp?.data[0]?.embedding);
}

// call generate embeddings
generateEmbedding('cat');
 