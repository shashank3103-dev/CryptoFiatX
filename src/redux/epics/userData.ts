import {AnyAction} from 'typescript-fsa';
import {Observable} from 'rxjs';
import {ofAction} from '../util/operators';
import {map, pluck, switchMap} from 'rxjs/operators';

import {combineEpics, Epic} from 'redux-observable';
import {SharedStoreState} from '../index';
import {fetchEligibleDevice} from '../actions/estore';
import {noParams} from '../util';

const fetchUsageEpic = (action$: Observable<AnyAction>) =>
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

export const userDataEpic: Epic<AnyAction, AnyAction, SharedStoreState> =
  combineEpics(fetchUsageEpic);
