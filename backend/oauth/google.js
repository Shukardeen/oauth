import dotenv from "dotenv";
dotenv.config();
import { Google } from "arctic";

const google = new Google(
    process.env.OAUTH_CLIENT_ID,
    process.env.OAUTH_CLIENT_SECRET,
    "http://localhost:3000/auth/google/callback"
);

export default google;