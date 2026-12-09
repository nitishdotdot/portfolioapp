import { Router } from "express";                      // to create a router
import { buyscriphistory } from "../../controller/tradeHistory/buy-scrip-history-controller"; // handler
const router = Router();                               // new router
router.get("/", buyscriphistory);                      // GET runs the handler
export default router;                                 // use it in the main files