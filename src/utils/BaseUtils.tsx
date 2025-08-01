import {Platform} from 'react-native';

export const getWeekDayFromDate = (currentDate: string) => {
  const date = new Date(currentDate);
  return date.getDay();
};

export const IS_IOS = Platform.OS === 'ios';
export const IS_ANDROID = Platform.OS === 'android';

export const ACTIVE_OPACITY = 0.6;

export const baseUrl = 'https://baseUrl/api/';

export type RequestError = {
  error: string;
  original: Error;
};

export const TRANSITION_DURATION = 200;

export const iconUrl = (name: string) => `${baseUrl}/${name}`;
