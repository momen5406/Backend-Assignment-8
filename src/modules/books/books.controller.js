import { Router } from "express";
import {
  breakArrayOfGenres,
  findBookByExcludeGenre,
  findBookByGenre,
  findBooksAfterYear,
  findBooksAfterYearAndSort,
  findBooksBeforeYear,
  findBooksByYears,
  findBooksYearIsInteger,
  findBookWithTitle,
  getThreeBooksAfterTwo,
  insertBook,
  insertManyBooks,
  updateFutureBook,
} from "./books.service.js";
import { joinBookWithLog } from "../logs/logs.service.js";

const router = Router();

router.post("", async (req, res, next) => {
  try {
    const data = req.body;
    const result = await insertBook(data);
    return res.status(201).json(result);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.post("/batch", async (req, res, next) => {
  try {
    const data = req.body;
    const result = await insertManyBooks(data);
    return res.status(201).json(result);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.patch("/Future", async (req, res, next) => {
  try {
    const result = await updateFutureBook();
    return res.status(201).json(result);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.get("/title", async (req, res, next) => {
  try {
    const title = req.query;
    const result = await findBookWithTitle(title);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.get("/year", async (req, res, next) => {
  try {
    const { from, to } = req.query;
    const books = await findBooksByYears(from, to);

    return res.status(200).json(books);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.get("/genre", async (req, res, next) => {
  try {
    const { genre } = req.query;
    const books = await findBookByGenre(genre);
    return res.status(200).json(books);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.get("/skip-limit", async (req, res, next) => {
  try {
    const books = await getThreeBooksAfterTwo();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.get("/year-integer", async (req, res, next) => {
  try {
    const books = await findBooksYearIsInteger();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.get("/exclude-genres", async (req, res, next) => {
  try {
    const books = await findBookByExcludeGenre();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.delete("/before-year", async (req, res, next) => {
  try {
    const { year } = req.query;
    const books = await findBooksBeforeYear(year);
    return res.status(200).json(books);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.get("/aggregate1", async (req, res, next) => {
  try {
    const books = await findBooksAfterYearAndSort();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.get("/aggregate2", async (req, res, next) => {
  try {
    const books = await findBooksAfterYear();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.get("/aggregate3", async (req, res, next) => {
  try {
    const result = await breakArrayOfGenres();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.get("/aggregate4", async (req, res, next) => {
  try {
    const result = await joinBookWithLog();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

export default router;
