// api/controllers/user.js
import { db } from "../db.js"; // Certifique-se que o .js está aqui também

export const getUsers = (_, res) => {
    const q = "SELECT * FROM usuarios";

    db.query(q, (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json(data);
    });
};