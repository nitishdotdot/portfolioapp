import { Request, Response } from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import { verifyToken } from "../lib/jwt";
import { updateUserData } from "../services/post-user-data-service";

// helper: saves the incoming file in the uploads/ folder
export const upload = multer({ dest: "uploads/" });

// helper: sends the file to Cloudinary, deletes the local copy, returns the URL
const uploadImage = async (path: string) => {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_SECRET,
    });
    const result = await cloudinary.uploader.upload(`./${path}`);
    fs.unlink(path, (error) => {
        if (error) console.log("error on delete:", error);
    });
    return result.secure_url;
};

export const postuserdata = async (req: Request, res: Response) => {
    try {
        const header = req.headers["authorization"];
        if (header == null) {
            res.status(404).send("require token");
            return;
        }
        const token = header.split(" ")[1];
        const decoded = verifyToken(token);
        const data = req.body;
        let imageUrl = "";
        try {
            if (req.file != null) {
                imageUrl = await uploadImage(req.file.path);
            }
        } catch (e) {
            console.log(e);
        }
        const response = await updateUserData(Number((decoded as any).id), data, imageUrl);
        res.send(response);
    } catch (e) {
        res.status(400).send("invalid token");
    }
};
