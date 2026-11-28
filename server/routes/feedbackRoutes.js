import express from "express";
import { createFeedback, getFeedback, updateFeedback } from "../controllers/feedbackController.js";

const router = express.Router();

router.get("/", getFeedback);
router.post("/", createFeedback);
router.put("/:id", updateFeedback);

export default router;
