import {NavigationRoute} from '../types/navigation';
import {IndexedMap} from '../utils/types';

export type MainNavigationStackProps = {};

export type MainNavigatorProps = {
  routeConfig: IndexedMap<NavigationRoute>;
};
