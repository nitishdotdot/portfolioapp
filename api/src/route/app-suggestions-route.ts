import { Router } from "express";
import { appsuggestions } from "../controller/app-suggestions-controller";

const router = Router();
router.post("/", appsuggestions);
export default router;
