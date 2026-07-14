import purchasesModel from "../models/purchases.js";

const purchasesController = {};

//Crear
purchasesController.create = async (req, res) => {
    try {
        const { quantity, total, paymentStatus, transactionId } = req.body;

        if (!quantity || !total) {
            return res.status(400).json({message: "quantity and total are required"});
        }

        const newPurchase = new purchasesModel({
            customerId: req.user.id,
            quantity,
            total,
            paymentStatus,
            transactionId,
        });

        await newPurchase.save();

        return res.status(201).json({message: "Purchase registered", purchase: newPurchase });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});    
    }
};

//consultas (admin)
purchasesController.getAll = async (req, res) => {
    try {
        const purchases = await purchasesModel.find().populate("customerId", "name email");
        return res.status(200).json(purchases)
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"}); 
    }
};

//Actualizar
purchasesController.update = async (req, res) => {
    try {
        const { quantity, total, paymentStatus, transactionId } = req.body;

        const updated = await purchasesModel.findByIdAndUpdate(
            req.params.id,
            { quantity, total, paymentStatus, transactionId },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({message: "Purchase not found"})
        }

        return res.status(200).json({message: "Purchase updated", purchase: updated });
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
};

//Eliminar
purchasesController.delete = async (req, res) => {
    try {
        const deleted = await purchasesModel.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({message: "Purchase not found"});
        }

        return res.status(200).json({message: "Purchase deleted"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
};

export default purchasesController;