import {combineEpics, Epic} from 'redux-observable';
import {Observable} from 'rxjs';
import {map, pluck, switchMap} from 'rxjs/operators';
import {AnyAction} from 'typescript-fsa';

import {SharedStoreState} from '../index';
import {noParams} from '../util';
import {ofAction} from '../util/operators';
import {fetchEligibleDevice} from '../actions/estore';

const getEligibleDeviceEpic = (action$: Observable<AnyAction>) =>
  action$.pipe(
    ofAction(fetchEligibleDevice.started),
    pluck<
      AnyAction,
      {
        subscriberNumber: string;
      }
    >('payload'),
    switchMap(({subscriberNumber}) => console.log('Api')), //getDevices(subscriberNumber)
    map(result => fetchEligibleDevice.done({params: noParams, result})),
  );

export const estoreEpic: Epic<AnyAction, AnyAction, SharedStoreState> =
  combineEpics(getEligibleDeviceEpic);
