import { Router } from "express";
import { alluser } from "../controller/all-user-controller";

const router = Router();
router.get("/", alluser);
export default router;
