// export function formatFloatNumber(value: number, isPercentage = false): number {
//     if (typeof value === 'number' && !isNaN(value) && value % 1 !== 0) {
//       if (isPercentage) {
//         if (value === 100 || value === 0) {
//           return value;
//         }
//       }

//       const integerPart = Math.floor(Math.abs(value));
//       if (integerPart >= 10) {
//         return parseFloat(value.toFixed(2));
//       } else {
//         return parseFloat(value.toFixed(3));
//       }
//     }

//     return value;
//   }

const truncateDecimal = (number: number, decimalPlaces: number) => {
  const factor = Math.pow(10, decimalPlaces);

  return Math.floor(number * factor) / factor;
};

export const formatIntencity = (value: any): any => {
  const number = Number(value);

  // Check if the value is NaN (invalid number)
  if (isNaN(number)) {
    return value; // Return the original value if it's not a valid number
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
