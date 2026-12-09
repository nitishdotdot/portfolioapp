import { Router } from "express";
import { aboutapp } from "../controller/about-app-controller";

const router = Router();
router.get("/", aboutapp);
export default router;
