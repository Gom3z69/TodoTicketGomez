import jsonwebtoken from "jsonwebtoken";
import { config } from "../../config.js";

export const validateAuthCookie = (allowedTypes = []) => {
    return (req, res, next) => {
        try {
            const { authCookie } = req.cookies;

            if (!authCookie) {
                return res.status(403).json({message: "No cookie found, authorization required"});
            }

            const decoded = jsonwebtoken.verify(authCookie, config.JWT.secret);

            if (allowedTypes.lenght > 0 && !allowedTypes.includes(decoded.userType)) {
                return res.status(401).json({message:"Acces denied"});
            }
            req.user = decoded;

            next();
        } catch (error) {
            console.log("error" + error);
            return res.status(401).json({message: "Invalid or expired token"});
        }
    };
};