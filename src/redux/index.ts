import {createEpicMiddleware} from 'redux-observable';

import userData, {UserDataState} from './reducers/userData';
import estore, {EstoreState} from './reducers/estore';
import {userDataEpic} from './epics/userData';

import {estoreEpic} from './epics/estore';

/**
 * shared by app and selfcare, but not by cws
 */
export interface SharedStoreState {
  userData: UserDataState;
  estore: EstoreState;
}

export const epicMiddleware = createEpicMiddleware();

export const sharedEpics = [userDataEpic, estoreEpic];

export const sharedReducers = {
  userData,
  estore,
};
