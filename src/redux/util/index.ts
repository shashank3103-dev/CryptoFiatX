import {Subject} from 'rxjs';

/**
 * used as a stub where typescript-fsa requires you to provide
 * params for asyncActionCreator.done but you don't care about it
 */
export const noParams = {} as any;

export const noEmitSubject = new Subject<string>();

export const buildURLQuery = (params: object) =>
  Object.entries(params)
    .map(pair => pair.map(encodeURIComponent).join('='))
    .join('&');
