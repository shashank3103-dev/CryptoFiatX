import {reducerWithInitialState} from 'typescript-fsa-reducers';
import {NullableFields} from '../../utils/types';
import {fetchEligibleDevice} from '../actions/estore';
import {signOut} from '../actions/userData';

export type EstoreState = NullableFields<{
  allDevices: null;
}>;

const initialState: EstoreState = {
  allDevices: null,
};

export default reducerWithInitialState<EstoreState>(initialState)
  .case(fetchEligibleDevice.done, (state, payload) => ({
    ...state,
    allDevices: payload?.result,
  }))
  .case(signOut.done, () => initialState)
  .build();
