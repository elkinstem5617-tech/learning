const baseUrl = 'http://localhost:3000';

const tests = [
  {
    method: 'GET',
    url: '/users/8',
    expectedStatus: 200,
  },
  {
    method: 'GET',
    url: '/users/999999',
    expectedStatus: 404,
    expectedError: 'User not found',
  },
  {
    method: 'PUT',
    url: '/users/999999',
    body: { name: 'Michael' },
    expectedStatus: 404,
    expectedError: 'User not found',
  },
  {
    method: 'DELETE',
    url: '/users/999999',
    expectedStatus: 404,
    expectedError: 'User not found',
  },
  {
    method: 'GET',
    url: '/test-error',
    expectedStatus: 500,
    expectedError: 'Internal server error',
  },
];

let passed = 0;
let failed = 0;

for (const [index, test] of tests.entries()) {
  try {
    const response = await fetch(`${baseUrl}${test.url}`, {
      method: test.method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(test.body),
      signal: AbortSignal.timeout(5000),
    });

    const data = await response.json();

    const statusSuccess = response.status === test.expectedStatus;
    const errorSuccess = test.expectedError === undefined || data.error === test.expectedError;

    const success = statusSuccess && errorSuccess;

    if (success) {
      passed++;
    } else {
      failed++;
    }

    console.log(
      `${success ? 'PASS' : 'FAIL'} | Тест №${index + 1}`,
      JSON.stringify(test.body),
      `| Ожидалось: ${test.expectedStatus}`,
      `| Получено: ${response.status}`,
    );
  } catch (error) {
    failed++;
    console.log(`FAIL | Тест №${index + 1}: ${error.message}`);
  }
  if (failed > 0) {
    process.exitCode = 1;
  }
}

console.log('\n--- Результаты тестирования ---');
console.log(`Всего тестов: ${tests.length}`);
console.log(`Успешных: ${passed}`);
console.log(`Проваленных: ${failed}`);
