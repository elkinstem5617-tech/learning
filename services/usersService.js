import { usersList, counter, saveUsers } from '../data.js';

export function getUsersList(options) {
  let result = [...usersList];
  if (options.name) {
    result = result.filter((user) => user.name.toLowerCase().includes(options.name.toLowerCase()));
  }
  if (options.id) {
    result = result.filter((user) => user.id === options.id);
  }
  if (options.sort === 'id') {
    // сортировка id
    if (options.order === 'desc') {
      result.sort((a, b) => b.id - a.id);
    } else {
      result.sort((a, b) => a.id - b.id);
    }
  }

  if (options.sort === 'name') {
    // сортировка по имени
    if (options.order === 'desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
  }
  return result;
}

export function getUserById(id) {
  const user = usersList.find((user) => user.id === id);
  return user;
}

export async function addUser(data) {
  const newMan = { ...data, id: ++counter.lastId };
  usersList.push(newMan);
  await saveUsers(usersList);
  return newMan;
}

export async function editUser(id, data) {
  const index = usersList.findIndex((user) => user.id === id);
  if (index === -1) {
    return undefined;
  }
  usersList[index] = { ...usersList[index], ...data, id: id };
  await saveUsers(usersList);
  return usersList[index];
}

export async function removeUser(id) {
  const index = usersList.findIndex((user) => user.id === id);
  if (index === -1) {
    return false;
  }
  usersList.splice(index, 1);
  await saveUsers(usersList);
  return true;
}
