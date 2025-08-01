import actionCreatorFactory from 'typescript-fsa';

const userDataActionCreator = actionCreatorFactory('userData');

export const setUserData = userDataActionCreator.async<void, void, string>(
  'user-data',
);

export const signOut = userDataActionCreator.async<void, void, string>(
  'sign-out',
);

export const noopAction = userDataActionCreator('noop');

export const setAPIEnvironment = userDataActionCreator<{
  apiEnvironment: string;
}>('API_ENVIRONMENT');
