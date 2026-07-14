import { config } from "../../config.js";
import fetch from "node-fetch";
const wompiController = {};

wompiController.generarToken = async (req, res) => {
    try {
        const response = await fetch("https://id.wompi.sv/connect/token", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
                grant_type: config-wompi.grant_type,
                audience: config.wompi.audience,
                client_id: config.wompi.client_id,
                client_password:config.wompi.client_password, 
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }
        return res.status(200).json(data);
    } catch (error) {
        console.error("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
};

wompiController.tokenizarTarjeta = async (req, res) => {
    try {
        const { token, card } = req. body;

        if (!token || !card) {
            return res.status(400).json({message: "Token and card are required"});
        }
        
        const response = await fetch("https://api.wompi.sv/Tokenizacion", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(card),
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        return res.status(200).json(data);
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
};

wompiController.paymentTest = async (req, res) => {
    try {
        const { token, formData } = req.body;

        if (!token || !formData) {
            return res.status(400).json({message: "token and formData are required"});
        }

        const response = await fetch(
            "https://api.wompi.sv/TransaccionCompra/TokenizadaSin3Ds", {
                method: "POST",
                headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(formData),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        return res.status(200).json(data);
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
};

export default wompiController;