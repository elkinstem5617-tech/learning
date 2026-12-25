import fs from 'node:fs/promises';
import { request } from '../request.js';

const firstPost = { name: 'Michael', email: 'test1@mail.com' };

const secondPost = { name: 'Daneel', email: 'test2@mail.com' };

const thirdPost = { name: 'Vasya', email: 'test3@mail.com' };

async function testPost(post) {
  return await request('http://localhost:3000/', `users/`, 'POST', post);
}

const results = await Promise.all([testPost(firstPost), testPost(secondPost), testPost(thirdPost)]);

const data = await fs.readFile('users.json', 'utf-8');
const dataJson = JSON.parse(data);

let fail = 0;
let pass = 0;
for (let user of results) {
  if (user[0] === 201) {
    const foundUser = dataJson.find((man) => man.id === user[1].id);
    if (foundUser !== undefined) {
      console.log('PASS: user saved');
      ++pass;
    } else {
      ++fail;
      process.exitCode = 1;
      console.log(`Потерялся: ${user[1].id}`);
    }
  } else {
    console.log(`FAIL: status ${user[0]}`);
    ++fail;
    process.exitCode = 1;
  }
}

console.log(`Удалось: ${pass}, Неудачно: ${fail}`);
console.log(`Всего тестов: ${fail + pass}`);
console.log(results);
