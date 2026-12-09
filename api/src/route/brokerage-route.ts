import { Router } from "express";
import { brokerage } from "../controller/brokerage-controller";

const router = Router();
router.get("/", brokerage);
export default router;
