import { createSession, joinSession, endSession } from "../controllers/sessionController.js";
import express from "express";
import  protect  from "../middleware/authMiddleware.js"

const router = express.Router();

router.post("/create", protect, createSession);
router.post("/join/:sessionId", protect,  joinSession);
router.post("/end/:sessionId", protect, endSession);

export default router;