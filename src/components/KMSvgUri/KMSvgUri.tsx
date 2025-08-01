import {KMIconSource} from '../KMIcon/KMIcon';
import React from 'react';
import {View, ViewStyle} from 'react-native';
import {SvgUri} from 'react-native-svg';

export type StcSvgUriProps = {
  style: ViewStyle;
  source: KMIconSource;
};

const StcSvgUri: React.FC<StcSvgUriProps> = ({style, source}) => {
  return (
    <View style={style}>
      <SvgUri height="100%" width="100%" uri={source} />
    </View>
  );
};

export default StcSvgUri;
