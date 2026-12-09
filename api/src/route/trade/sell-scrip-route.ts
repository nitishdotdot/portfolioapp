import { Router } from "express";
import { sellscrip } from "../../controller/trade/sell-scrip-controller";
const router = Router();
router.post('/', sellscrip);
export default router;