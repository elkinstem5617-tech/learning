const baseUrl = "http://localhost:3000/users";
const userId = 2;

const tests = [
    { body: { name: "Michael" }, expected: 200 },
    { body: { email: "test@mail.ru" }, expected: 200 },
    { body: { name: "Michael", email: "test@mail.ru" }, expected: 200 },
    { body: {}, expected: 400 },
    { body: { age: 25 }, expected: 400 },
    { body: { name: "" }, expected: 400 },
    { body: { name: 123 }, expected: 400 },
    { body: { email: 123 }, expected: 400 },
    { body: { email: "test" }, expected: 400 },
    { body: { name: "Michael", email: "" }, expected: 400 },
    { body: [], expected: 400 },
    { body: { name: "Michael" }, expected: 404, id: 999999 }
];

let passed = 0;
let failed = 0;

for (const [index, test] of tests.entries()) {
    try {
        const response = await fetch(
            `${baseUrl}/${test.id ?? userId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(test.body),
                signal: AbortSignal.timeout(5000)
            }
        );

        const success = response.status === test.expected;

        if (success) {
            passed++;
        } else {
            failed++;
        }

        console.log(
            `${success ? "PASS" : "FAIL"} | Тест №${index + 1}`,
            JSON.stringify(test.body),
            `| Ожидалось: ${test.expected}`,
            `| Получено: ${response.status}`
        );

    } catch (error) {
        failed++;
        console.log(`FAIL | Тест №${index + 1}: ${error.message}`);
    }
}

console.log("\n--- Результаты тестирования ---");
console.log(`Всего тестов: ${tests.length}`);
console.log(`Успешных: ${passed}`);
console.log(`Проваленных: ${failed}`);