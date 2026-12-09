import express from "express";
import { usersList, counter, saveUsers, readUsers } from "../data.js"

const router = express.Router();

router.get("/", (req, res) => {
    res.json(usersList);
});

router.get('/:id', (req, res) => {
    const userId = usersList.find((user) => user.id === Number(req.params.id))
    if (!userId) {
        return res.status(404).json({ error: "Пользователь не найден" });
    }
    res.json(userId)
})

router.post("/", async (req, res) => {
    if (req.body && typeof (req.body) === "object"
        && !Array.isArray(req.body)
        && typeof (req.body.name) === "string"
        && req.body.name.trim().length >= 2
        && req.body.name.trim().length <= 50
        && req.body.email
        && typeof (req.body.email) === "string"
        && req.body.email.includes("@")) {
        const newMan = { ...req.body, id: ++counter.lastId };
        usersList.push(newMan);
        await saveUsers(usersList);
        res.status(201).json(newMan);
    } else {
        res.status(400).json({ error: "Bad request" })
    }
});

router.put('/:id', async (req, res) => {
    if (!req.body || typeof (req.body) !== "object"
        || Array.isArray(req.body)) {
        return res.status(400).json({ error: "Bad request" })
    }

    if (!("name" in req.body) && !("email" in req.body)){
        return res.status(400).json({ error: "Bad request" })
    }

    if ("name" in req.body) {
        if (typeof (req.body.name) !== "string"
            || req.body.name.trim().length < 2
            || req.body.name.trim().length > 50) {
            return res.status(400).json({ error: "Некорректное имя" });
        }
    }
    if ("email" in req.body) {
        if (typeof (req.body.email) !== "string"
            || !req.body.email.includes("@")) {
                return res.status(400).json({ error: "Некорректный email" })
        }
    }

    {
        const index = usersList.findIndex((user) => user.id === Number(req.params.id));
        if (index === -1) {
            return res.status(404).json({ error: "Пользователь не найден" })
        }
        usersList[index] = { ...usersList[index], ...req.body, id: Number(req.params.id) }
        await saveUsers(usersList);
        return res.status(200).json(usersList[index]);
    }
})

router.delete('/:id', async (req, res) => {
    const index = usersList.findIndex((user) => user.id === Number(req.params.id))
    if (index === -1) {
        return res.status(404).json({ error: "Пользователь не найден" })
    }
    usersList.splice(index, 1);
    await saveUsers(usersList);
    return res.status(200).json("Удален");
})

export default router;