/*
● customerId
● quantity
● purchaseDate
● total
● paymentStatus
● transactionId
*/

import { Schema, model } from "mongoose";

const purchasesSchema = new Schema(
    {
        customerId: {
            type: Schema.Types.ObjectId,
            ref: "Users",
            required: true
        },
        quantity: {
            type: Number,
            required: true
        },
        purchaseDate: {
            type: Date,
            default: Date.now
        },
        total: {
            type: Number,
            required: true
        },
        paymentStatus: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending",
        },
        transactionId: {
            type: String,
            default: null
        },
    },
    {
        timestamps: true,
    }
);

export default model("Purchase", purchasesSchema);