import type { API } from 'homebridge' with { 'resolution-mode': 'import' };

import { CalendarStatePlatform } from './platform';
import { PLATFORM_NAME } from './settings';

export = (api: API): void => {
  api.registerPlatform(PLATFORM_NAME, CalendarStatePlatform);
};
