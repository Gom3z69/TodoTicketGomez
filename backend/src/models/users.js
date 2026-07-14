/*
● name
● email
● password
● role
● isVerified
● loginAttempts
● timeOut
*/

import { Schema, model } from "mongoose";

const usersSchema = new Schema(
    {
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ["customer", "admin"],
            default: "customer"
        },
        isVerified: {
            type: Boolean,
            default: "customer"
        },
        loginAttempts: {
            type: Number,
            default: 0
        },
        timeOut: {
            type: Date,
            default: null
        },
    },
    {
        timestamps: true
    }
);

export default model("User", usersSchema);