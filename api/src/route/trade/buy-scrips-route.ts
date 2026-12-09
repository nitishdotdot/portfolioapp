import { Router } from "express";
import { buyScrip } from "../../controller/trade/buy-scrips-controller";
const router = Router();
router.post('/', buyScrip);
export default router;