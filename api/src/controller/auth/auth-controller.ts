import { findUser, createUser } from "../../services/auth/auth.service"
import { createUserInput } from "../../types/create-user-input";
import { googleToken } from "../../lib/google-auth"
import "../../lib/hash"
import { generateToken } from "../../lib/jwt";
import { comparePassword, hassThisPassword } from "../../lib/hash";
export const googleSignIn = async (req, res) => {
    const name = req.body.name;
    const email = req.body.email;
    const googleId = req.body.googleId;
    const photoUrl = req.body.photoUrl;
    const idToken = req.body.idToken;
    let role;
    if (req.body.role) {
        role = req.body.role;
    } else {
        role = "user";
    }
    const tokenResponse = await googleToken(idToken);
    if (name && email && googleId && photoUrl && idToken) {
        try {
            if (!tokenResponse["payload"]["email_verified"]) {
                res.Status(404);
                return;
            }
            const person = await findUser(email);
            if (person != null) {

                res.send(generateToken(person));
                return;
            }
            const data: createUserInput = { name, email, googleId, photoUrl, role };
            const user = await createUser(
                data
            );

            res.send(generateToken(user));
        } catch (e) {
            res.sendStatus(400);
        }
    } else {
        res.sendStatus(404);
    }
}
export const signUp = async (req, res) => {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;
    const role = (!req.body.role) ? "user" : req.body.role;
    if (email && password && name) {
        let hassedPassword = await hassThisPassword(password);
        const data: createUserInput = {
            name, email, hassedPassword, role
        };
        await createUser(data);
        res.sendStatus(200);
    } else {
        res.sendStatus(400);
    }
}
export const signIn = async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;
    if (email && password) {
        const user = await findUser(
            email.trim(""));
        if (user == null) {
            res.sendStatus(404);
            return;
        } else {
            const token = generateToken(user);
            const isMatch = await comparePassword(password, user.password!);
            if (isMatch) {
                res.send(token);
            } else res.sendStatus(400);
        }
    } else {
        res.sendStatus(400);
    }
};