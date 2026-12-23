import { AppError } from '../errors/AppError.js';
import { findAll, findById, create, update, remove } from '../repositories/usersRepository.js';

export function getUsersList(options) {
  let result = findAll();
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
  const user = findById(id);
  if (user === undefined) {
    throw new AppError('User not found', 404);
  }
  return user;
}

export async function addUser(data) {
  const newMan = await create(data);
  return newMan;
}

export async function editUser(id, data) {
  const updateUser = await update(id, data);
  if (updateUser === undefined) {
    throw new AppError('User not found', 404);
  }
  return updateUser;
}

export async function removeUser(id) {
  const removedUser = await remove(id);
  if (removedUser === false) {
    throw new AppError('User not found', 404);
  }
  return true;
}
