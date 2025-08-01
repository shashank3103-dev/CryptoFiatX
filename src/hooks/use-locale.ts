import React, {useContext} from 'react';
import {I18nManager} from 'react-native';

import {Locale} from '../types/i18n';
import {defaultLocale} from '../locales';
import {AppContext} from '../gate/AppStateGate';

I18nManager.allowRTL(false);

export const I18nContext = React.createContext(defaultLocale);

export const useLocale = (): Locale => {
  const {locale} = useContext(AppContext);

  return locale;
};
