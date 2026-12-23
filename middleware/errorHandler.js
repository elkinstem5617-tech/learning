import { AppError } from "../errors/AppError.js";


export function errorHandler(error, req, res, next) {
  if ( error instanceof AppError){
    return res.status(error.statusCode).json({ error: error.message });
  }
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
}
