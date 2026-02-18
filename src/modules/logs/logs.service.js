import { db } from "../../database/connection.js";

export const insertLog = async (data) => {
  const result = await db.collection("logs").insertOne(data);
  return result;
};

export const joinBookWithLog = async () => {
  const cursor = db.collection("logs").aggregate([
    {
      $lookup: {
        from: "books",
        localField: "book_id",
        foreignField: "_id",
        as: "book_details",
      },
    },
  ]);
  const books = await cursor.toArray();
  return books;
};
