import { usersList, counter, saveUsers } from '../data.js';
import { AppError } from '../errors/AppError.js';

export function getUsersList(options) {
  let result = [...usersList];
  // поиск по id или по части name
  if (options.name) {
    result = result.filter((user) => user.name.toLowerCase().includes(options.name.toLowerCase()));
  }
  if (options.id) {
    result = result.filter((user) => user.id === options.id);
  }
  // сортировка id
  if (options.sort === 'id') {
    if (options.order === 'desc') {
      result.sort((a, b) => b.id - a.id);
    } else {
      result.sort((a, b) => a.id - b.id);
    }
  }
  // сортировка по имени
  if (options.sort === 'name') {
    if (options.order === 'desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
  }

  const total = result.length;
  // пагинация
  if (options.page && options.limit) {
    const totalPages = Math.ceil(total / options.limit);
    const start = (options.page - 1) * options.limit;
    const end = start + options.limit;
    result = result.slice(start, end);

    return {
      data: result,
      total,
      page: options.page,
      limit: options.limit,
      totalPages,
    };
  }

  return result;
}

export function getUserById(id) {
  const user = usersList.find((user) => user.id === id);
  if (user === undefined) {
    throw new AppError('User not found', 404);
  }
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
    throw new AppError('User not found', 404);
  }
  usersList[index] = { ...usersList[index], ...data, id: id };
  await saveUsers(usersList);
  return usersList[index];
}

export async function removeUser(id) {
  const index = usersList.findIndex((user) => user.id === id);
  if (index === -1) {
    throw new AppError('User not found', 404);
  }
  usersList.splice(index, 1);
  await saveUsers(usersList);
  return true;
}
