import * as arctic from "arctic";
import google from "../oauth/google.js";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import { cookieConfig, loginUser, clearCookies } from "../utils/utils.js";

const getGoogleLoginPage = (req, res) => {
  try {
    const { mode } = req.params;
    if (req.user) return res.redirect("/");
    const state = arctic.generateState();
    const codeVerifier = arctic.generateCodeVerifier();
    const scopes = ["openid", "profile", "email"];
    const url = google.createAuthorizationURL(state, codeVerifier, scopes);

    // store state as cookie
    res.cookie("oauth_mode", mode);
    res.cookie("oauth_state", state, cookieConfig);

    // store code verifier as cookie
    res.cookie("oauth_code_verifier", codeVerifier, cookieConfig);

    return res.status(200).json({ url });
  } catch (error) {
    console.log("ERROR GETTING SCREEN :: ", error);
    res.status(500).json({ err: "Something went wrong" });
  }
};

const getGoogleLoginCallback = async (req, res) => {
  const { code, state } = req.query;
  const { oauth_mode: mode, oauth_state, oauth_code_verifier } = req.cookies;

  if (
    !code ||
    !state ||
    !oauth_state ||
    state !== oauth_state ||
    !oauth_code_verifier
  ) {
    return res.json({ error: "Invalid request" });
  }

  let tokens;
  try {
    tokens = await google.validateAuthorizationCode(code, oauth_code_verifier);
  } catch (err) {
    console.log("ERROR IN AUTH TOKEN :: ", err);
    res.json({ error: "Couldn't login, please try again later" });
  }

  const claims = arctic.decodeIdToken(tokens.idToken());
  const { sub: googleUserId, name, email } = claims;

  if (mode === "login") {
    try {
      clearCookies(res);
      const user = await User.findOne({ email });
      if (!user) return res.json({ error: "Invalid credentials" });
      if (user.isOAuthUser) {
        loginUser(res, email);
        // res.status(200).json({ message: "logged in successfully" });
        res.redirect(`${process.env.FRONTEND_URL}/dashboard`);
      } else {
        user.isOAuthUser = true;
        await user.save();
        loginUser(res, email);
        // res.status(200).json({ message: "logged in successfully" });
        res.redirect(`${process.env.FRONTEND_URL}/dashboard`);
      }
    } catch (error) {
      console.log("ERROR LOGGING IN VIA OAUTH :: ", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }

  if (mode === "signup") {
    try {
      clearCookies(res);
      const user = await User.findOne({ email });
      if (!!user) return res.redirect(`${process.env.FRONTEND_URL}/dashboard`);
      const newUser = await User.create({
        name,
        email,
        isOAuthUser: true,
      });

      res.status(201).json({ message: "registered successfully", newUser });
    } catch (error) {
      console.log("ERROR REGISTERING USER VIA OAUTH :: ", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
};

const handleUserSignup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.findOne({ email });
    if (user) return res.json({ error: "User already exists" });
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      isOAuthUser: false,
    });
    res.status(201).json({ message: "registered successfully", newUser });
  } catch (error) {
    console.log("ERROR REGISTERING USER :: ", error);
    res.json({ error: "Internal server error" });
  }
};

const handleUserLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.json({ error: "Invalid credentials" });
    if (user.isOAuthUser) {
      return res.json({ error: "password reset required" });
    }
    const result = bcrypt.compare(password, user.password);
    if (!result) return res.json({ error: "Invalid credentials" });
    loginUser(res, email);
    res.status(200).json({ message: "logged in successfully", user });
  } catch (error) {
    console.log("ERROR LOGGING IN USER :: ", error);
    res.json({ error: "Internal server error" });
  }
};

const handleUserLogout = (req, res) => {
  const token = req.cookies;
  if (!token) return res.json({ error: "Invalid request" });
  res.clearCookie("token");
  res.status(200).json({ message: "Logged out successfully" });
  // res.redirect("/");
};

export {
  getGoogleLoginPage,
  getGoogleLoginCallback,
  handleUserLogout,
  handleUserSignup,
  handleUserLogin,
};
