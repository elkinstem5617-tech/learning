let savedData;

async function save(data, delay) {
  await new Promise(resolve => setTimeout(resolve, delay));
  savedData = data;
}

await Promise.all([
  save(['A'], 300),
  save(['A', 'B'], 100),
  save(['A', 'B', 'C'], 200)
]);

console.log(savedData);