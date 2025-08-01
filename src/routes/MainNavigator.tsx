/* eslint-disable react-hooks/exhaustive-deps */
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack';
import React, {useMemo} from 'react';
import {
  MainNavigationStackProps,
  MainNavigatorProps,
} from './MainNavigationStackProps';
import commonRoutes from './commonRoutes';
import {KMRouteContext} from '../hooks/use-km-route';
import {closableScreenOptions, slidingScreenOptions} from './options';

const Stack = createStackNavigator<MainNavigationStackProps>();

const MainNavigator: React.FC<MainNavigatorProps> = ({routeConfig}) => {
  const TransitionScreenOptions = {
    ...TransitionPresets.SlideFromRightIOS,
  };

  const routes = useMemo(
    () => ({...commonRoutes, ...routeConfig}),
    [commonRoutes, routeConfig],
  );

  return (
    <KMRouteContext.Provider value={routes}>
      <Stack.Navigator
        headerMode="none"
        initialRouteName="Splash"
        screenOptions={TransitionScreenOptions}>
        {Object.keys(routes).map(routeKey => {
          const route = routes[routeKey];
          return (
            <Stack.Screen
              key={routeKey}
              name={routeKey}
              component={route.component}
              options={{
                ...route.customOptions,
                ...(route.closable
                  ? closableScreenOptions
                  : slidingScreenOptions),
              }}
            />
          );
        })}
      </Stack.Navigator>
    </KMRouteContext.Provider>
  );
};

export default MainNavigator;
