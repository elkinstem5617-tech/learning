import fs from 'node:fs/promises';

async function readUsers() {
  const data = await fs.readFile('users.json', 'utf-8');
  const dataJson = JSON.parse(data);
  return dataJson;
}

let writeQueue = Promise.resolve();

async function saveUsers(users) {
  const usersString = JSON.stringify(users, null, 2);
  const writeTask = writeQueue.then(() => fs.writeFile('users.json', usersString, 'utf-8'));
  writeQueue = writeTask.catch(()=> {})
  await writeTask;
}

let usersList = await readUsers();

const userIds = usersList.map((user) => user.id);
const counter = { lastId: Math.max(...userIds, 0) };

export function findAll() {
  const result = [...usersList];
  return result;
}

export function findById(id) {
  const user = usersList.find((user) => user.id === id);
  return user;
}

export async function create(data) {
  const newMan = { ...data, id: ++counter.lastId };
  usersList.push(newMan);
  await saveUsers(usersList);
  return newMan;
}

export async function update(id, data) {
  const index = usersList.findIndex((user) => user.id === id);
  if (index === -1) {
    return undefined;
  }
  usersList[index] = { ...usersList[index], ...data, id: id };
  await saveUsers(usersList);
  return usersList[index];
}

export async function remove(id) {
  const index = usersList.findIndex((user) => user.id === id);
  if (index === -1) {
    return false;
  }
  usersList.splice(index, 1);
  await saveUsers(usersList);
  return true;
}
