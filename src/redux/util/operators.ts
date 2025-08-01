import {ActionCreator, AnyAction, isType} from 'typescript-fsa';
import {filter} from 'rxjs/operators';
import {Observable} from 'rxjs';
import {noopAction} from '../actions/userData';

export const ofAction =
  <T>(actionCreator: ActionCreator<T>) =>
  (action$: Observable<AnyAction>) =>
    action$.pipe(filter(actionCreator.match));

export const notNoopAction = (a: AnyAction) => !isType(a, noopAction);
