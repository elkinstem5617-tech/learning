import express from "express";
import { usersList, counter, saveUsers, readUsers } from "../data.js"
import { validateCreateUser, validateUpdateUser } from "../middleware/validateUsers.js";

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

router.post("/", validateCreateUser, async (req, res, next) => {
    try {
    const newMan = { ...req.body, id: ++counter.lastId };
    usersList.push(newMan);
    await saveUsers(usersList);
    res.status(201).json(newMan);
    } catch (error) {
        next(error)
    }
});

router.put('/:id', validateUpdateUser, async (req, res, next) => {
    try {
        const index = usersList.findIndex((user) => user.id === Number(req.params.id));
        if (index === -1) {
            return res.status(404).json({ error: "Пользователь не найден" })
        }
        usersList[index] = { ...usersList[index], ...req.body, id: Number(req.params.id) }
        await saveUsers(usersList);
        return res.status(200).json(usersList[index]);
    } catch (error) {
        next(error)
    }
})

router.delete('/:id', async (req, res, next) => {
    try {
        const index = usersList.findIndex((user) => user.id === Number(req.params.id))
        if (index === -1) {
            return res.status(404).json({ error: "Пользователь не найден" })
        }
        usersList.splice(index, 1);
        await saveUsers(usersList);
        return res.status(200).json("Удален");
    } catch (error) {
        next(error)
    }
})

export default router;