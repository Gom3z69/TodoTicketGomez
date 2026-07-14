import dotenv from "dotenv";

dotenv.config();

export const config = {
    server: {
        port: process.env.PORT || 4000,
    },
    db: {
        uri: process.env.DB_URI,
    },
    JWT: {
        secret: process.env.JWT_SECRET,
        expiresIn: "30d",
    },
    email: {
        user_email: process.env.USER_EMAIL,
        user_password: process.env.USER_PASSWORD,
    },
    wompi: {
        grant_type: process.env.GRANT_TYPE,
        audience: process.env.AUDIENCE,
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET,
    },
};