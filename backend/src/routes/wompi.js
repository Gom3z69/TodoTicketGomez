import express from "express";
import wompiController from "../controllers/wompiController.js";
import { validateAuthCookie } from "../middlewares/authMiddleware.js";

const router = express.Router();

router
    .route("/token")
    .post(validateAuthCookie(["customer", "admin"]), wompiController.generarToken);

router
    .route("/tokenizeCard")
    .post(validateAuthCookie(["customer", "admin"]), wompiController.tokenizarTarjeta);
    
router
    .route("/paymentTest")
    .post(validateAuthCookie(["customer", "admin"]), wompiController.paymentTest);    

export default router;    