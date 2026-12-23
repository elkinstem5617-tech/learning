const baseUrl = 'http://localhost:3000';

const tests = [
  { url: '/users', expectedStatus: 200 },
  { url: '/users?id=abc', expectedStatus: 400 },
  { url: '/users?id=8', expectedStatus: 200 },
  { url: '/users?page=-8&limit=5', expectedStatus: 400 },
  { url: '/users?id=8.5', expectedStatus: 400 },
  { url: '/users?page=1&limit=1488', expectedStatus: 400 },
  { url: '/users?page=2', expectedStatus: 400 },
  { url: '/users?sort=email', expectedStatus: 400 },
  { url: '/users?order=sorry', expectedStatus: 400 },
  { url: '/users?name=Alligator123', expectedStatus: 200 },
  { url: '/users?id=8&id=9', expectedStatus: 400 },
  { url: '/users?page=8&limit=5', expectedStatus: 200 },
];

async function startTests() {
  let passed = 0;
  let failed = 0;

  for (const [index, test] of tests.entries()) {
    try {
      const response = await fetch(`${baseUrl}${test.url}`, {
        method: 'GET',
        signal: AbortSignal.timeout(5000),
      });
      console.log(test.url);
      const success = response.status === test.expectedStatus;

      if (success) {
        passed++;
      } else {
        failed++;
      }

      console.log(
        `${success ? 'PASS' : 'FAIL'} | Тест №${index + 1}`,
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
}

startTests();
