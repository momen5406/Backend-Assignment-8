import { db } from "../../database/connection.js";

export const insertBook = async (data) => {
  const result = await db.collection("books").insertOne(data);
  return result;
};

export const insertManyBooks = async (data) => {
  const result = await db.collection("books").insertMany(data);
  return result;
};

export const updateFutureBook = async () => {
  const result = await db.collection("books").updateOne({ title: "Future" }, { $set: { year: 2022 } });
  return result;
};

export const findBookWithTitle = async (title) => {
  const result = await db.collection("books").findOne(title);
  return result;
};

export const findBooksByYears = async (from, to) => {
  const cursor = db
    .collection("books")
    .find({ $and: [{ year: { $gt: Number(from) } }, { year: { $lt: Number(to) } }] });
  const books = await cursor.toArray();
  return books;
};

export const findBookByGenre = async (genre) => {
  const cursor = db.collection("books").find({ genres: genre });
  const books = await cursor.toArray();
  return books;
};

export const getThreeBooksAfterTwo = async () => {
  const cursor = db.collection("books").aggregate([{ $skip: 2 }, { $limit: 2 }, { $sort: { year: -1 } }]);
  const books = await cursor.toArray();
  return books;
};

export const findBooksYearIsInteger = async () => {
  const cursor = db.collection("books").find({ year: { $type: "number" } });
  const books = await cursor.toArray();
  return books;
};

export const findBookByExcludeGenre = async () => {
  const cursor = db.collection("books").find({ genres: { $nin: ["Horror", "Science Fiction"] } });
  const books = await cursor.toArray();
  return books;
};

export const findBooksBeforeYear = async (year) => {
  const result = await db.collection("books").deleteMany({ year: { $lt: Number(year) } });
  return result;
};

export const findBooksAfterYearAndSort = async () => {
  const cursor = db.collection("books").aggregate([{ $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }]);
  const books = await cursor.toArray();
  return books;
};

export const findBooksAfterYear = async () => {
  const cursor = db
    .collection("books")
    .aggregate([{ $match: { year: { $gt: 2000 } } }, { $project: { _id: 0, title: 1, author: 1, year: 1 } }]);
  const books = await cursor.toArray();
  return books;
};

export const breakArrayOfGenres = async () => {
  const cursor = db
    .collection("books")
    .aggregate([{ $unwind: "$genres" }, { $project: { _id: 0, title: 1, genres: 1 } }]);
  const books = await cursor.toArray();
  return books;
};
