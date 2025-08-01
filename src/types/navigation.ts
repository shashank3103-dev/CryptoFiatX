import React from 'react';
import {StackNavigationOptions} from '@react-navigation/stack';
import {ImageSourcePropType} from 'react-native';

export type TabConfigItem = {
  name: string;
  component: React.ComponentType;
  icon: ImageSourcePropType;
  iconActive: ImageSourcePropType;
};

export type DrawerConfigItem =
  | DrawerConfigItemRoute
  | DrawerConfigItemDeepLink
  | DrawerConfigItemSeparator;

export type DrawerConfigItemRoute = {
  label: string;
  route: string;
  icon: ImageSourcePropType;
  params?: any;
};
export type DrawerConfigItemDeepLink = {
  label: string;
  deepLink: string;
  icon: ImageSourcePropType;
};
export type DrawerConfigItemSeparator = {
  separator: true;
};

export type NavigationRoute = {
  component: React.FC;
  closable?: boolean;
  customOptions?: StackNavigationOptions;
};

export const DRAWER_SEPARATOR = {
  route: 'SEPARATOR',
  label: 'SEPARATOR',
  separator: true,
};
