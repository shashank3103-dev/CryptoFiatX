import actionCreatorFactory from 'typescript-fsa';

const getEstoreCreator = actionCreatorFactory('getEligibleDevice');

export const fetchEligibleDevice = getEstoreCreator.async<
  {
    subscriberNumber: string;
  },
  any,
  void
>('fetch-eligible-devices');

export const GNLResetDevice = getEstoreCreator('RESET_ESTORE_DEVICE');
