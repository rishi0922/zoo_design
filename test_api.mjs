import { Client, ml } from '@kittycad/lib';
import dotenv from 'dotenv';
dotenv.config();

async function test() {
  const token = process.env.VITE_ZOO_API_KEY;
  console.log("Testing with token starting with:", token ? token.substring(0, 8) : "null");
  
  const client = new Client(token);
  try {
    const result = await ml.create_text_to_cad({
      client: client,
      output_format: 'glb',
      body: { prompt: "a small cube" }
    });
    console.log("Success! ID:", result.id);
  } catch (err) {
    console.error("API Error:", err);
  }
}

test();
