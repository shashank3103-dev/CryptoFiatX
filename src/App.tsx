import React from 'react';
import {LogBox} from 'react-native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';

import {persist, store} from './redux/store';
import AppStateGate from './gate/AppStateGate';
import AsyncStorage from '@react-native-async-storage/async-storage';

//Method to get token from Async storage - 3rd Sep, 2020
export const getToken = async () => {
  const jsonValue = await AsyncStorage.getItem('accessToken');
  return jsonValue != null ? jsonValue : '';
};

export const setToken = async (token: string) => {
  await AsyncStorage.setItem('accessToken', token);
};

const App = () => {
  LogBox.ignoreLogs(['Warning: ...']);
  LogBox.ignoreAllLogs();

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persist}>
        <AppStateGate />
      </PersistGate>
    </Provider>
  );
};

export default App;
