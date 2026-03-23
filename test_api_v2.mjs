import { Client, ml } from '@kittycad/lib';

async function test() {
  const token = "api-d69151cd-34c3-43d9-a5c8-a8504f3a1f70";
  console.log("Testing with hardcoded token...");
  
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
    if (err.message) console.log("Message:", err.message);
    if (err.status) console.log("Status:", err.status);
  }
}

test();
