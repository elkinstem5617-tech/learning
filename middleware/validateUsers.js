import { isValidPositiveInteger } from '../utils/validators.js';

export function validateCreateUser(req, res, next) {
  if (
    req.body &&
    typeof req.body === 'object' &&
    !Array.isArray(req.body) &&
    typeof req.body.name === 'string' &&
    req.body.name.trim().length >= 2 &&
    req.body.name.trim().length <= 50 &&
    req.body.email &&
    typeof req.body.email === 'string' &&
    req.body.email.includes('@')
  ) {
    next();
  } else {
    res.status(400).json({ error: 'Bad request' });
  }
}

export function validateUpdateUser(req, res, next) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Bad request' });
  }

  if (!('name' in req.body) && !('email' in req.body)) {
    return res.status(400).json({ error: 'Bad request' });
  }

  if ('name' in req.body) {
    if (
      typeof req.body.name !== 'string' ||
      req.body.name.trim().length < 2 ||
      req.body.name.trim().length > 50
    ) {
      return res.status(400).json({ error: 'Bad request' });
    }
  }
  if ('email' in req.body) {
    if (typeof req.body.email !== 'string' || !req.body.email.includes('@')) {
      return res.status(400).json({ error: 'Bad request' });
    }
  }
  next();
}

export function validateUsersQuery(req, res, next) {
  // page существует
  if ('page' in req.query) {
    if (!isValidPositiveInteger(req.query.page)) {
      return res.status(400).json({ error: '	Page must be a positive integer' });
    }
  }
  // limit существует
  if ('limit' in req.query) {
    
    if (!isValidPositiveInteger(req.query.limit, 100)) {
      return res.status(400).json({ error: 'Limit must be an integer between 1 and 100' });
    }
  }
  // id существует
  if ('id' in req.query) {
   
    if (!isValidPositiveInteger(req.query.id)) {
      return res.status(400).json({ error: 'ID must be a positive integer' });
    }
  }

  if ('sort' in req.query) {
    if (!['name', 'id'].includes(req.query.sort)) {
      return res.status(400).json({ error: 'Sort must be id or name' });
    }
  }

  if ('order' in req.query) {
    if (!['desc', 'asc'].includes(req.query.order)) {
      return res.status(400).json({ error: 'Order must be asc or desc' });
    }
  }

  if ('name' in req.query) {
    if (typeof req.query.name !== 'string') {
      return res.status(400).json({ error: 'Name must be a non-empty string' });
    }
    if (req.query.name.trim() === '') {
      return res.status(400).json({ error: 'Name must be a non-empty string' });
    }
  }

  const hasPage = 'page' in req.query;
  const hasLimit = 'limit' in req.query;

  if (hasPage !== hasLimit) {
    return res.status(400).json({ error: 'Page and limit must be provided together' });
  }
  next();
}
