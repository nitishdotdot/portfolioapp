import { Router } from "express";
import { aboutuser } from "../controller/about-user-controller";
const router = Router();
router.get('/', aboutuser);
export default router;