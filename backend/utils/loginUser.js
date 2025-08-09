import jwt from "jsonwebtoken";
import { cookieConfig } from "./utils.js";

const loginUser = (res, email) => {
  const token = jwt.sign(email, process.env.JWT_AUTH_SECRET);

  res.cookie("token", token, cookieConfig);
  return { success: true, message: "logged in successfully" };
};

export default loginUser;
