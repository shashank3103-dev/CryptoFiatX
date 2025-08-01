import {NavigationRoute} from '../types/navigation';
import {IndexedMap} from '../utils/types';

import Splash from '../module/Splash';
import Login from '../module/login/Login';
import NeedHelp from '../module/needHelp/NeedHelp';
import CountryListScreen from '../module/country/CountryListScreen';

const commonRoutes: IndexedMap<NavigationRoute> = {
  Splash: {
    component: Splash,
  },
  Login: {
    component: Login,
  },
  NeedHelp: {
    component: NeedHelp,
  },
  CountryListScreen: {
    component: CountryListScreen,
  },
};

export default commonRoutes;
