import React, {useContext} from 'react';
import {useRoute} from '@react-navigation/native';
import {NavigationRoute} from '../types/navigation';
import {RouteProp} from '@react-navigation/core/lib/typescript/src/types';
import {ParamListBase} from '@react-navigation/routers';
import {IndexedMap} from '../utils/types';

export const KMRouteContext = React.createContext<IndexedMap<NavigationRoute>>(
  {},
);

const useKmRoute = <T extends RouteProp<ParamListBase, string>>() => {
  const routes = useContext<IndexedMap<NavigationRoute>>(KMRouteContext);
  const {name, params} = useRoute<T>();

  const route = routes[name];

  return {
    params: params || {},
    closable: route.closable,
  } as T & {closable?: boolean};
};

export default useKmRoute;
