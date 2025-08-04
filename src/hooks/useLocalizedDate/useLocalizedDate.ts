import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import {jwtDecode} from 'jwt-decode';
import {useCallback} from 'react';

import useUserStore from '../../store/userStore/userStore';

import {GeoIPType, UseLocalizedDateFormatterReturnType} from './interfaces';

dayjs.extend(utc);
dayjs.extend(timezone);

export const useLocalizedDateFormatter =
  (): UseLocalizedDateFormatterReturnType => {
    const {token} = useUserStore();
    const userData: any = jwtDecode(token);
    const geoIP: GeoIPType = userData?.geoip;

    const timeZone = geoIP?.timeZone;
    const countryCode = geoIP?.countryCode;

    const formatLocalizedDate = useCallback(
      (date: string | Date): string => {
        if (!date || !timeZone || !countryCode) return '';

        const localizedDate = dayjs(date).tz(timeZone);

        const formatter = new Intl.DateTimeFormat(countryCode, {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        });

        return formatter.format(localizedDate.toDate());
      },
      [timeZone, countryCode]
    );

    return {formatLocalizedDate};
  };
