import express from "express";
import { usersList, counter } from "../data.js"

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

router.post("/", (req, res) => {
    const newMan = { ...req.body, id: ++counter.lastId };
    usersList.push(newMan);
    res.status(201).json(newMan);
});

router.put('/:id', (req, res) => {
    const index = usersList.findIndex((user) => user.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: "Пользователь не найден" })
    }
    usersList[index] = { ...usersList[index], ...req.body, id: Number(req.params.id) }
    return res.status(200).json(usersList[index])
})

router.delete('/:id', (req, res) => {
    const index = usersList.findIndex((user) => user.id === Number(req.params.id))
    if (index === -1) {
        return res.status(404).json({ error: "Пользователь не найден" })
    }
    usersList.splice(index, 1);
    return res.status(200).json("Удален");
})

export default router;