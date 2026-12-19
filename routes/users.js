import express from 'express';
import { validateCreateUser, validateUpdateUser, validateUsersQuery } from '../middleware/validateUsers.js';
import {
  createUser,
  deleteUser,
  getOneUser,
  getUsers,
  updateUser,
} from '../controllers/usersControllers.js';

const router = express.Router();

router.get('/', validateUsersQuery, getUsers);

router.get('/:id', getOneUser);

router.post('/', validateCreateUser, createUser);

router.put('/:id', validateUpdateUser, updateUser);

router.delete('/:id', deleteUser);

export default router;
