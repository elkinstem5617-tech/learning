import { AppError } from '../errors/AppError.js';

const error = new AppError('User not found', 404);

console.log(error.message);
console.log(error.statusCode);
console.log(error instanceof AppError);
console.log(error instanceof Error);
