import { Router } from "express";
import { insertLog } from "./logs.service.js";

const router = Router();

router.post("", async (req, res, next) => {
  try {
    const data = req.body;
    const result = await insertLog(data);
    return res.status(201).json(result);
  } catch (error) {
    return res.status(error.cause || 500).json({ message: error.message });
  }
});

export default router;
