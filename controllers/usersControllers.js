import { addUser, editUser, getAllUsers, getUserById, removeUser } from "../services/usersService.js";

export function getUsers(req, res) {
    res.json(getAllUsers());
}


export function getOneUser(req, res) {
    const user = getUserById(Number(req.params.id))
    if (!user) {
        return res.status(404).json({
            error: "Пользователь не найден"
        });
    }
    return res.status(200).json(user)

}

export async function createUser(req, res, next) {
    try {
        const newMan = await addUser(req.body);
        res.status(201).json(newMan);
    } catch (error) {
        next(error)
    }
}

export async function updateUser(req, res, next) {
    try {
        const update = await editUser(Number(req.params.id), req.body);
        if (!update) {
            return res.status(404).json({ error: "Пользователь не найден" })
        }
        return res.status(200).json(update);
    } catch (error) {
        next(error)
    }
}

export async function deleteUser(req, res, next) {
    try {
        const deleted = await removeUser(Number(req.params.id));
        if (!deleted) {
            return res.status(404).json({ error: "Пользователь не найден" })
        }
        return res.status(200).json("Удален");
    } catch (error) {
        next(error)
    }
}

