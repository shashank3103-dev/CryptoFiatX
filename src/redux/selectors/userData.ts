import {SharedStoreState} from '../index';
import {createSelector} from 'reselect';

export const userDataSelector = (state: SharedStoreState) => state.userData;

export const userSelector = createSelector(
  userDataSelector,
  state => state.user,
);

export const apiEnvironmentSelector = createSelector(
  userDataSelector,
  state => state.apiEnvironment || 'PROD',
);
