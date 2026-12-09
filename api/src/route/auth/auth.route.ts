import { Router } from "express";
import { googleSignIn, signIn, signUp } from "../../controller/auth/auth-controller"
const router = Router();
//import { router } from "../../lib/router";
router.post('/google-sign-in', googleSignIn);
router.post('/sign-up', signUp);
router.post('/sign-in', signIn);
export default router;