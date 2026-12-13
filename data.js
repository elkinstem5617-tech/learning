import fs from "node:fs/promises";

export async function readUsers(){
    const data = await fs.readFile("users.json","utf-8");
    const dataJson = JSON.parse(data);
    return dataJson;
};

export async function saveUsers(users){
    const usersString = JSON.stringify(users, null, 2);
    await fs.writeFile("users.json", usersString,"utf-8")
}

export let usersList = await readUsers();

const userIds = usersList.map((user) => user.id)
export const counter = { lastId: Math.max(...userIds, 0) };

