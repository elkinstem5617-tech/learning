import { isValidPositiveInteger } from '../utils/validators.js';

const tests = [
  { value: '5', expected: true },
  { value: '0', expected: false },
  { value: '-5', expected: false },
  { value: '2.5', expected: false },
  { value: 'abc', expected: false },
  { value: '', expected: false },
  { value: '         ', expected: false },
  { value: 5, expected: false },
  { value: '100', max: 100, expected: true },
  { value: '101', max: 100, expected: false },
  { value: '300', expected: true },
];

function startTests() {
  let passed = 0;
  let failed = 0;
  for (const [index, test] of tests.entries()) {
    const result = isValidPositiveInteger(test.value, test.max);
    console.log(test.value);
    const success = result === test.expected;

    if (success) {
      passed++;
    } else {
      failed++;
    }

    console.log(
      `${success ? 'PASS' : 'FAIL'} | Тест №${index + 1}`,
      `| Ожидалось: ${test.expected}`,
      `| Получено: ${result}`,
    );
  }
  console.log('\n--- Результаты тестирования ---');
  console.log(`Всего тестов: ${tests.length}`);
  console.log(`Успешных: ${passed}`);
  console.log(`Проваленных: ${failed}`);
  if (failed > 0) {
    process.exitCode = 1;
  }
}

startTests();
