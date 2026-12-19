export function isValidPositiveInteger(value, max = Infinity) {
  if (typeof value !== 'string') {
    return false;
  }
  // value не пустая строка
  if (value.trim() === '') {
    return false;
  }
  // value теперь число, проверка что больше 1 и это целое число
  const num = Number(value);
  if (num < 1 || !Number.isInteger(num) || num > max) {
    return false;
  }
  return true;
}
