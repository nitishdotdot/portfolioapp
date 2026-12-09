import { Router } from "express";                      // to create a router
import { sellscriphistory } from "../../controller/tradeHistory/sell-scrip-history-controller" // handler
const router = Router();                               // new router
router.get("/", sellscriphistory);                      // GET runs the handler
export default router;                                 // use it in the main files