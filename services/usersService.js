import { usersList, counter, saveUsers } from "../data.js";

export function getAllUsers() {
    return usersList;
}

export function getUserById(id) {
    const user = usersList.find((user) => user.id === id);
    return user
}

export async function addUser(data) {
    const newMan = { ...data, id: ++counter.lastId };
    usersList.push(newMan);
    await saveUsers(usersList);
    return newMan
}

export async function editUser(id, data) {
    const index = usersList.findIndex((user) => user.id === id)
    if (index === -1) {
        return undefined
    }
    usersList[index] = { ...usersList[index], ...data, id: id };
    await saveUsers(usersList);
    return usersList[index]
}

export async function removeUser(id) {
    const index = usersList.findIndex((user) => user.id === id)
    if (index === -1) {
        return false
    }
    usersList.splice(index, 1);
    await saveUsers(usersList);
    return true
}