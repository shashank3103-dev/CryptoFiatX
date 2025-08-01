import {StyleSheet, TextStyle, ViewStyle} from 'react-native';
import {moderateScale} from './scaling';

export const styleFontSize = StyleSheet.create({
  extraSmall: {
    fontSize: moderateScale(9),
  },
  small: {
    fontSize: moderateScale(11),
  },
  medium: {
    fontSize: moderateScale(14),
  },
  large: {
    fontSize: moderateScale(16),
  },
  xLarge: {
    fontSize: moderateScale(19),
  },
  xxLarge: {
    fontSize: moderateScale(25),
  },
});

export const rtlAlign: ViewStyle | TextStyle = {
  alignSelf: 'flex-start',
  textAlign: 'left',
};
