import React, {createContext, useEffect, useState} from 'react';
import {I18nManager, NativeModules} from 'react-native';
import {defaultLocale, localeMap} from '../locales';
import {Locale} from '../types/i18n';
import {NavigationContainer, NavigationState} from '@react-navigation/native';
import Navigator from '../routes/MainNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {I18nContext, useLocale} from '../hooks/use-locale';
import {IntlProvider} from 'react-intl';
import {noop, BehaviorSubject, Subscription, Subject} from 'rxjs';
import {map, mergeMap, withLatestFrom} from 'rxjs/operators';
import restart from 'react-native-restart';
import {IS_ANDROID} from '../utils/BaseUtils';

export type AppContextType = {
  locale: Locale;
  navState?: NavigationState;
};

const initialContext: AppContextType = {
  locale: localeMap[I18nManager.isRTL ? 'ar' : 'en'],
};

export const APP_CONTEXT_KEY = 'km:fiatx:app:context:key';

export const AppContext = createContext<AppContextType>(initialContext);

export var language = initialContext.locale.locale;

const localeSubject = new Subject<Locale>();

export const setLocale = (locale: string) =>
  localeSubject.next(localeMap[locale] || defaultLocale);

const serializeState = (state: AppContextType): string => JSON.stringify(state);

const deserializeState = (data: string): AppContextType => JSON.parse(data);

const recoverState = () =>
  AsyncStorage.getItem(APP_CONTEXT_KEY).then(data =>
    data ? deserializeState(data) : initialContext,
  );

const storeState = (state: AppContextType) => {
  return AsyncStorage.setItem(APP_CONTEXT_KEY, serializeState(state));
};

const resetNavState = (locale: Locale) => storeState({locale});

const navigationSubject = new BehaviorSubject<NavigationState | undefined>(
  undefined,
);

const savedState$ = localeSubject.pipe(
  withLatestFrom(navigationSubject),
  map<[Locale, NavigationState | undefined], AppContextType>(
    ([locale, navState]) => ({locale, navState}),
  ),
  mergeMap<AppContextType, Promise<AppContextType>>(context =>
    storeState(context).then(() => context),
  ),
);

const AppStateGate: React.FC = () => {
  const [state, setState] = useState<AppContextType | null>(null);
  const lang = useLocale();

  useEffect(() => {
    let s: Subscription;
    if (state) {
      s = savedState$.subscribe(context => {
        if (IS_ANDROID) {
          NativeModules.LanguageChange.forceRTL(context.locale.isRTL);
        }
        I18nManager.forceRTL(context.locale.isRTL);
        restart.Restart();
      });
    }
    return () => s && s.unsubscribe();
  }, [state]);

  useEffect(() => {
    recoverState().then(recoveredState => {
      const refreshedLocale = localeMap[recoveredState.locale.locale];

      console.log('locale:::', recoveredState);

      resetNavState(refreshedLocale).then(() =>
        setState({...recoveredState, locale: refreshedLocale}),
      );
    });
  }, []);

  if (!state) {
    return null;
  } else {
    return (
      <IntlProvider
        locale={lang.locale}
        messages={lang.messages}
        onError={noop}>
        <I18nContext.Provider value={lang}>
          <AppContext.Provider value={state}>
            <NavigationContainer>
              <Navigator />
            </NavigationContainer>
          </AppContext.Provider>
        </I18nContext.Provider>
      </IntlProvider>
    );
  }
};

export default AppStateGate;
