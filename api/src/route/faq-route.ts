import { Router } from "express";
import { createfaq, getfaq } from "../controller/faq-controller";

const router = Router();
router.get("/", getfaq);
router.post("/", createfaq);
export default router;
