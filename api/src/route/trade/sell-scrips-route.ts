import { Router } from "express";
import { buyScrip } from "../../controller/trade/buy-scrips-controller";
import { sellScrip } from "../../controller/trade/sell-scrips-controller";
const router = Router();
router.post('/sell-scrip', sellScrip);
export default router;