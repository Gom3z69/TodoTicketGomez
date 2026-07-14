import express from "express";
import purchasesController from "../controllers/purchasesController.js";
import { validateAuthCookie } from "../middlewares/authMiddleware.js";

const router = express.Router();

router
    .route("/")
    .post(validateAuthCookie(["customer", "admin"]), purchasesController.create)
    .get(validateAuthCookie(["admin"]), purchasesController.delete);

router
    .route("/:id")
    .put(validateAuthCookie(["customer", "admin"]), purchasesController.update)
    .delete(validateAuthCookie(["admin"]), purchasesController.delete);
    
export default router;    