import { Router } from "express";
import { deleteuser } from "../controller/delete-user-controller";

const router = Router();
router.post("/", deleteuser);
export default router;
