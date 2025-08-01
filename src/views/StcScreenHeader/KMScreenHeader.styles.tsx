import {StyleSheet, I18nManager, Platform} from 'react-native';
import {
  fontMedium,
  fontButton2,
  lineHeightNormal,
  fontLabel1,
} from '../../utils/fonts';
import {BLACK, reddishPink} from '../../utils/Colors';
import {
  horizontalScale,
  normalizeFontSize,
  verticalScale,
} from '../../utils/responsive';

const CONTAINER_PADDING = horizontalScale(20);

const kmScreenHeaderStyles = StyleSheet.create({
  wrapper: {
    height: verticalScale(60),
    paddingHorizontal: CONTAINER_PADDING,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  back: {
    position: 'absolute',
    left: CONTAINER_PADDING,
    transform: [{rotate: I18nManager.isRTL ? '180deg' : '0deg'}],
    padding: horizontalScale(2.5),
  },
  title: {
    ...fontLabel1,
    fontSize: normalizeFontSize(16),
    lineHeight: verticalScale(24),
    letterSpacing: 0.5,
    color: BLACK,
    marginStart: horizontalScale(50),
    marginEnd: horizontalScale(50),
  },

  icon: {
    padding: horizontalScale(10),
    width: horizontalScale(24),
    height: verticalScale(24),
  },

  iconfullimage: {
    padding: horizontalScale(10),
    width: Platform.OS === 'ios' ? horizontalScale(30) : horizontalScale(20),
    height: Platform.OS === 'ios' ? verticalScale(30) : verticalScale(20),
  },

  iconRight: {
    position: 'absolute',
    right: CONTAINER_PADDING,
  },

  linkLabel: {
    ...fontButton2,
    ...fontMedium,
    lineHeight: lineHeightNormal(fontButton2.fontSize as number),
    color: reddishPink,
  },
});

export default kmScreenHeaderStyles;
