import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.DB_HOST);

export const connectDB = async () => {
  try {
    await client.connect();
    console.log("Database connected successfully.");
  } catch (error) {
    console.log(`Failed to connect: ${error}`);
  }
};

export const db = client.db("assignment");
