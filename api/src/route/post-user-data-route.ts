import { Router } from "express";
import { postuserdata, upload } from "../controller/post-user-data-controller";

const router = Router();
router.post("/", upload.single("image"), postuserdata);
export default router;
