import { getUsers } from "./api.js";

export let usersList = await getUsers();
export const counter = { lastId: usersList.length };