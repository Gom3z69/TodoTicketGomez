import bcryptjs from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import usersModel from "../models/users.js";
import { config } from "../../config.js";
const loginController = {};
loginController.login = async (req, res) => {
   try {
       const { email, password } = req.body;
       const userFound = await usersModel.findOne({ email });
       if (!userFound) {
           return res.status(400).json({ message: "User not found" });
       }
       if (!userFound.isVerified) {
           return res.status(403).json({ message: "Account not verified" });
       }
       if (userFound.timeOut && userFound.timeOut > Date.now()) {
           return res.status(403).json({ message: "Blocked account, try later" });
       }
       const isMatch = await bcryptjs.compare(password, userFound.password);
       if (!isMatch) {
           userFound.loginAttempts = (userFound.loginAttempts || 0) + 1;
           if (userFound.loginAttempts >= 5) {
               userFound.timeOut = Date.now() + 5 * 60 * 1000;
               userFound.loginAttempts = 0;
               await userFound.save();
               return res.status(403).json({ message: "Blocked account for too many attempts" });
           }
           await userFound.save();
           return res.status(401).json({ message: "Wrong password" });
       }
       userFound.loginAttempts = 0;
       userFound.timeOut = null;
       await userFound.save();
       const token = jsonwebtoken.sign(
           { id: userFound._id, userType: userFound.role },
           config.JWT.secret,
           { expiresIn: config.JWT.expiresIn }
       );
       res.cookie("authCookie", token, { maxAge: 30 * 24 * 60 * 60 * 1000 });
       return res.status(200).json({
           message: "Login successfully",
           user: { id: userFound._id, name: userFound.name, role: userFound.role },
       });
   } catch (error) {
       console.log("error" + error);
       return res.status(500).json({ message: "Internal server error" });
   }
};
export default loginController;