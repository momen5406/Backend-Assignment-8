import { Router } from "express";
import {
  createAuthorsCollection,
  createBooksCollection,
  createIndexOnTitleOfBook,
  createLogsCollection,
} from "./collection.service.js";

const router = Router();

router.post("/books", async (req, res, next) => {
  try {
    const collection = await createBooksCollection();
    return res.status(201).json({ ok: 1 });
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.post("/authors", async (req, res, next) => {
  try {
    const data = req.body;
    const collection = await createAuthorsCollection(data);
    return res.status(201).json(collection);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.post("/logs/capped", async (req, res, next) => {
  try {
    const collection = await createLogsCollection();
    return res.status(201).json({ ok: 1 });
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

router.post("/books/index", async (req, res, next) => {
  try {
    const result = await createIndexOnTitleOfBook();
    return res.status(201).json({ result });
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

export default router;
