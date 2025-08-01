import {reducerWithInitialState} from 'typescript-fsa-reducers';

import {setAPIEnvironment, setUserData, signOut} from '../actions/userData';

export type UserDataState = {
  user: any | null;
  apiEnvironment: string;
};

const initialState: UserDataState = {
  user: null,
  apiEnvironment: 'PROD',
};

export default reducerWithInitialState<UserDataState>(initialState)
  .case(setUserData.done, (state, payload) => ({
    ...state,
    user: payload?.result,
  }))
  .case(signOut.done, _state => ({
    ...initialState,
  }))
  .case(setAPIEnvironment, (state, {apiEnvironment}) => ({
    ...state,
    apiEnvironment: apiEnvironment,
  }))
  .build();
