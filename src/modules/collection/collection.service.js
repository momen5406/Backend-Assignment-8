import { db } from "../../database/connection.js";
import { Authors } from "./../../database/index.js";

export const createBooksCollection = async () => {
  const collection = await db.createCollection("books", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["title"],
        properties: {
          title: {
            bsonType: "string",
            minLength: 2,
            description: "Title of Book - Required",
          },
        },
      },
    },
  });

  return collection;
};

export const createAuthorsCollection = async (data) => {
  const collection = await Authors.insertOne(data);
  return collection;
};

export const createLogsCollection = async () => {
  const collection = await db.createCollection("logs", { capped: true, size: 1000000 });
  return collection;
};

export const createIndexOnTitleOfBook = async () => {
  const result = await db.collection("books").createIndex({ title: 1 });
  return result;
};
