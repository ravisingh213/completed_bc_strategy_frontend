export interface GeoIPType {
    cityName: string;
    continentCode: string;
    countryCode: string;
    countryCode3: string;
    countryName: string;
    latitude: number;
    longitude: number;
    subdivisionCode: string;
    subdivisionName: string;
    timeZone: string;
  }

export interface UseLocalizedDateFormatterReturnType {
  formatLocalizedDate: (date: string | Date) => string;
};