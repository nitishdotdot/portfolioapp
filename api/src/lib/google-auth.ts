import { OAuth2Client } from "google-auth-library";
import "../lib/dotenv"
const googleAuth = new OAuth2Client(
    process.env.CLIENT_ID,
    process.env.SERVER_ID
);
export const googleToken = async (idToken: string) => await googleAuth.verifyIdToken({
    idToken: idToken,
});