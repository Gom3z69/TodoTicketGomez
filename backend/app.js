import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import registerRoutes from "./src/routes/register.js";
import loginRoutes from "./src/routes/login.js";
import logoutRoutes from "./src/routes/logout.js";
import wompiRoutes from "./src/routes/wompi.js";
import purchasesRoutes from "./src/routes/purchases.js";

const app = express();

app.use(
    cors({
        origin: true,
        credentials: true,
    })
);
app.use(express.json());
app.use(cookieParser());
app.get("/", (req, res) => {
    res.json({message: "TodoTicket API funcionando correctamente"});
});
app.use("/api/register", registerRoutes);
app.use("/api/login", loginRoutes);
app.use("/api/logout", logoutRoutes);
app.use("/api/wompi", wompiRoutes);
app.use("/api/purchases", purchasesRoutes);

export default app;