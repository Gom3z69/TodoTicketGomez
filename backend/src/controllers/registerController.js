import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken"; 
import bcryptjs from "bcryptjs"; 
import usersModel from "../models/users.js";
import { config } from "../../config.js";

const registerController = {};

registerController.register = async (req, res) => {
 try {
   const { name, email, password, role } = req.body;
   if (!name || !email || !password) {
     return res
       .status(400)
       .json({ message: "name, email and password are required" });
   }
   
   const existsUser = await usersModel.findOne({ email });
   if (existsUser) {
     return res.status(400).json({ message: "User already exists" });
   }
  
   const passwordHashed = await bcryptjs.hash(password, 10);
 
   const randomCode = crypto.randomBytes(3).toString("hex");
   
   const token = jsonwebtoken.sign(
     {
       randomCode,
       name,
       email,
       password: passwordHashed,
       role: role === "admin" ? "admin" : "customer",
     },
     config.JWT.secret,
     { expiresIn: "15m" }
   );
   
   res.cookie("registrationCookie", token, { maxAge: 15 * 60 * 1000 });
 
   const transporter = nodemailer.createTransport({
     service: "gmail",
     auth: {
       user: config.email.user_email,
       pass: config.email.user_password,
     },
   });
   const mailOptions = {
     from: config.email.user_email,
     to: email,
     subject: "TodoTicket - Verificacion de cuenta",
     text:
       "Para verificar tu cuenta en TodoTicket, utiliza este codigo: " +
       randomCode +
       ". Expira en 15 minutos.",
   };
   transporter.sendMail(mailOptions, (error, info) => {
     if (error) {
       console.log("error" + error);
       return res.status(500).json({ message: "Error sending email" });
     }
     return res
       .status(200)
       .json({ message: "Verification code sent to email" });
   });
 } catch (error) {
   console.log("error" + error);
   return res.status(500).json({ message: "Internal server error" });
 }
};

registerController.verifyCode = async (req, res) => {
 try {
  
   const { verificationCode } = req.body;
 
   const token = req.cookies.registrationCookie;
   if (!token) {
     return res
       .status(400)
       .json({ message: "No registration in progress, register first" });
   }
 
   const decoded = jsonwebtoken.verify(token, config.JWT.secret);
   

   const { randomCode: storedCode, name, email, password, role } = decoded;

  console.log()

   if (verificationCode !== storedCode) {
     return res.status(400).json({ message: "Invalid code" });
   }
  
   const newUser = new usersModel({
     name,
     email,
     password,
     role,
     isVerified: true,
   });
   await newUser.save();
   res.clearCookie("registrationCookie");
   return res.status(200).json({ message: "User registered and verified" });
 } catch (error) {
   console.log("error" + error);
   return res.status(500).json({ message: "Internal server error" });
 }
};

export default registerController;