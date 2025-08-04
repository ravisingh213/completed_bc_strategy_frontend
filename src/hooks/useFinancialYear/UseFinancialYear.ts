import dayjs from 'dayjs';
import {useMemo} from 'react';

import {FinancialYearType} from '../../enums/Enums';

// Function to get the start month of the financial year
const getStartMonth = (fiscalYear: FinancialYearType): number => {
  const startMonths: Record<FinancialYearType, number> = {
    AprMar: 3, // April (Month index 3)
    JanDec: 0, // January (Month index 0)
    JulJun: 6, // July (Month index 6)
    OctSep: 9 // October (Month index 9)
  };

  return startMonths[fiscalYear];
};

export const useFinancialYear = (
  fiscalYear: FinancialYearType
): {
  currentFinancialYear: string;
  yearOptions: Array<{value: string; label: string}>;
} => {
  const startMonth = getStartMonth(fiscalYear);
  const currentYear = dayjs().year();
  const isNewFinancialYear = dayjs().month() >= startMonth;

  const currentFinancialYear =
    fiscalYear === 'JanDec'
      ? `${currentYear}`
      : isNewFinancialYear
        ? `${currentYear}-${currentYear + 1}`
        : `${currentYear - 1}-${currentYear}`;

  const yearOptions = useMemo(() => {
    const result = [];
    const startYear = 2000;
    const endYear = isNewFinancialYear ? currentYear + 1 : currentYear;

    for (let year = startYear; year < endYear; year++) {
      result.push({
        value: fiscalYear === 'JanDec' ? `${year}` : `${year}-${year + 1}`,
        label: fiscalYear === 'JanDec' ? `${year}` : `${year}-${year + 1}`
      });
    }

    return result.reverse();
  }, [fiscalYear, isNewFinancialYear, currentYear]);

  return {currentFinancialYear, yearOptions};
};
