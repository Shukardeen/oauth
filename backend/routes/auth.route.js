import express from "express";
const router = express.Router();
import {
  handleUserLogout,
  getGoogleLoginPage,
  getGoogleLoginCallback,
  handleUserSignup,
  handleUserLogin,
} from "../controllers/auth.contoller.js";

//login and signup with google routes
router.get("/google/callback", getGoogleLoginCallback);

router.get("/google/:mode", getGoogleLoginPage);

//manual login and signup routes
router.post("/login", handleUserLogin);
router.post("/signup", handleUserSignup);

//logout route
router.get("/logout", handleUserLogout);

export default router;
