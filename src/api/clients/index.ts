import StcClient from './KMClient';
import CONFIG from '../config';
import {store} from './../../redux/store';

export const getBaseHTTPSURL = () => {
  const apiEnvironment = store.getState()?.userData?.apiEnvironment || 'PROD';
  console.log('apiEnvironment:::', apiEnvironment);
  let baseURL = '';
  if (apiEnvironment == 'PROD') {
    baseURL = CONFIG.API_ENVIRONMENTS.PROD.BASE_HTTPS_URL;
  } else {
    baseURL = CONFIG.API_ENVIRONMENTS.UAT.BASE_HTTPS_URL;
  }
  return baseURL;
};

export const stcClient = new StcClient('', getBaseHTTPSURL());
