import { Router } from "express";
import { user } from "../controller/user-controller";
const router = Router();
router.get('/', user);
export default router;