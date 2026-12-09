import { Router } from "express";
import { deletescrip } from "../controller/delete-scrip-controller";

const router = Router();
router.delete("/", deletescrip);
export default router;
