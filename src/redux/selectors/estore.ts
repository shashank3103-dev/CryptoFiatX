import {SharedStoreState} from '../index';
import {createSelector} from 'reselect';

export const estoreSelector = (state: SharedStoreState) => state.estore;

export const getAllDeviceSelector = createSelector(
  estoreSelector,
  state => state.allDevices,
);
