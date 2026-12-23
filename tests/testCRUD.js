import { request } from '../request.js';

let userId;

const newPost = { name: 'Michael', email: 'test@mail.com' };

const [status, data] = await request('http://localhost:3000/', 'users', 'POST', newPost);

if (status === 201) {
  userId = data.id;
  console.log('POST worked');
} else {
  throw new Error('Failed to create test user');
}

const test1 = await request('http://localhost:3000/', `users/${userId}`, 'GET');

const test2 = await request('http://localhost:3000/', `users/${userId}`, 'PUT', { name: 'mimi' });

const test3 = await request('http://localhost:3000/', `users/${userId}`, 'DELETE');

const test4 = await request('http://localhost:3000/', `users/${userId}`, 'GET');

if (test1[0] === 200 && test1[1].id === userId) {
  console.log('GET worked');
} else {
  console.log('FAIL: GET');
  process.exitCode = 1;
}

if (test2[0] === 200 && test2[1].name === 'mimi') {
  console.log({ 'PUT worked': test2[1].name });
} else {
  console.log('FAIL: PUT');
  process.exitCode = 1;
}

if (test3[0] === 200) {
  console.log('DELETE worked');
} else {
  console.log('FAIL: DELETE');
  process.exitCode = 1;
}

if (test4[0] === 404) {
  console.log('This user is deleted(GET worked x2)');
} else {
  console.log('FAIL: GET');
  process.exitCode = 1;
}
