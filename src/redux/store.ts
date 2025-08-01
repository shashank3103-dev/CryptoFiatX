import {applyMiddleware, combineReducers, createStore} from 'redux';
import {combineEpics, Epic} from 'redux-observable';
import {composeWithDevTools} from 'redux-devtools-extension';
import {persistReducer, persistStore} from 'redux-persist';
import {AnyAction} from 'typescript-fsa';

import {
  sharedReducers,
  epicMiddleware,
  SharedStoreState,
  sharedEpics,
} from './index';
import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

export interface NativeStoreState extends SharedStoreState {}

const nativeRootReducer = combineReducers({
  ...sharedReducers,
});

const persistedReducer = persistReducer(persistConfig, nativeRootReducer);

const middlewares: any[] = [epicMiddleware];
// if (__DEV__) {
//   const createDebugger = require('redux-flipper').default;
//   middlewares.push(createDebugger());
//   //middlewares.push(logger);
// }

const store = createStore(
  persistedReducer,
  composeWithDevTools(applyMiddleware(...middlewares)),
);

const persist = persistStore(store);

const nativeRootEpic: Epic<AnyAction, AnyAction> = combineEpics(...sharedEpics);

epicMiddleware.run(nativeRootEpic);

export {store, persist};
