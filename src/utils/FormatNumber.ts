const truncateDecimal = (number: number, decimalPlaces: number) => {
  const factor = Math.pow(10, decimalPlaces);

  return Math.floor(number * factor) / factor;
};

export const formatVariance = (value: any, id: string): any => {
  const number = Number(value);

  // Check if the value is NaN (invalid number)
  if (isNaN(number)) {
    return value; // Return the original value if it's not a valid number
  }

  // If key === 2, show up to 12 decimal places
  if (id === '2') {
    return number.toFixed(12); // Show up to 12 decimal places
  }

  // For key === 1 or key === 3, follow the existing rules
  const integerPart = Math.abs(Math.floor(number));
  const numDigits = integerPart.toString().length;

  if (numDigits === 1) {
    return truncateDecimal(number, 3).toFixed(3); // Truncate to 3 decimal places
  } else if (numDigits >= 2) {
    return truncateDecimal(number, 2).toFixed(2); // Truncate to 2 decimal places
  } else {
    return truncateDecimal(number, 2).toFixed(2); // Default to 2 decimal places
  }
};

const sumValue = /(\d)(?=(\d\d)+\d$)/g;
const parserRegex = /\$\s?|(,*)/g;
export const formatIndian = (value: string | number | undefined): string => {
  if (value === null || value === undefined || isNaN(Number(value))) {
    return '';
  }

  const numValue = Number(value);
  if (numValue === 0) return '0';

  if (Number.isInteger(numValue)) {
    return numValue.toString().replace(sumValue, '$1,');
  }

  const formatted = numValue.toFixed(2);
  const stringArray = formatted.split('.');

  return (
    stringArray[0].replace(sumValue, '$1,') +
    (stringArray[1] ? '.' + stringArray[1] : '')
  );
};
export const parseIndian = (value: string | undefined): string => {
  if (!value) return '';

  return value.replace(parserRegex, '');
};
