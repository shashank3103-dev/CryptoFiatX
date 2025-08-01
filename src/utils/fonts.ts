import {I18nManager, TextStyle} from 'react-native';
import {normalizeFontSize, verticalScale} from './responsive';
import {
  interBold,
  interLight,
  interMedium,
  interRegular,
  interSemiBold,
} from '../components/KMText';

export const lineHeightNormal = (n: number) => n * 1.2;

export const fontBold: TextStyle = {
  fontFamily: interBold,
};
export const fontMedium: TextStyle = {
  fontFamily: interMedium,
};
export const fontRegular: TextStyle = {
  fontFamily: interRegular,
};
export const fontLight: TextStyle = {
  fontFamily: interLight,
};
export const semiBold: TextStyle = {
  fontFamily: interSemiBold,
};

export const fontLabel1: TextStyle = {
  ...fontMedium,
  fontSize: normalizeFontSize(14),
  lineHeight: I18nManager.isRTL ? verticalScale(23) : verticalScale(14),
  letterSpacing: 1,
};
export const fontLabel11: TextStyle = {
  ...fontMedium,
  fontSize: normalizeFontSize(13),
  lineHeight: I18nManager.isRTL ? verticalScale(25) : verticalScale(16),
  letterSpacing: 1,
};

export const fontLabel2: TextStyle = {
  ...fontLabel1,
  fontSize: normalizeFontSize(12),
  lineHeight: I18nManager.isRTL ? verticalScale(23) : verticalScale(14),
};

export const fontMedium14: TextStyle = {
  ...fontMedium,
  fontSize: normalizeFontSize(14),
  lineHeight: I18nManager.isRTL ? verticalScale(26) : verticalScale(18),
  letterSpacing: 0.5,
};

export const fontRegular10: TextStyle = {
  ...fontRegular,
  fontSize: normalizeFontSize(10),
  lineHeight: I18nManager.isRTL ? verticalScale(26) : verticalScale(14),
  letterSpacing: 0.5,
};

export const fontRegular12: TextStyle = {
  ...fontRegular,
  fontSize: normalizeFontSize(12),
  lineHeight: I18nManager.isRTL ? verticalScale(26) : verticalScale(16),
  letterSpacing: 0.5,
};

export const fontRegular14: TextStyle = {
  ...fontRegular,
  fontSize: normalizeFontSize(14),
  lineHeight: I18nManager.isRTL ? verticalScale(26) : verticalScale(18),
  letterSpacing: 0.5,
};

export const fontRegular16: TextStyle = {
  ...fontRegular,
  fontSize: normalizeFontSize(16),
  lineHeight: I18nManager.isRTL ? verticalScale(26) : verticalScale(22),
  letterSpacing: 0.5,
};

export const fontMedium16: TextStyle = {
  ...fontMedium,
  fontSize: normalizeFontSize(16),
  lineHeight: I18nManager.isRTL ? verticalScale(26) : verticalScale(20),
  letterSpacing: 0.5,
};

export const fontMedium19: TextStyle = {
  ...fontMedium,
  fontSize: normalizeFontSize(19),
  lineHeight: I18nManager.isRTL ? verticalScale(26) : verticalScale(16),
  letterSpacing: 0.5,
};

export const fontBold14: TextStyle = {
  ...fontBold,
  fontSize: normalizeFontSize(14),
  lineHeight: I18nManager.isRTL ? verticalScale(26) : verticalScale(20),
  letterSpacing: 0.5,
};

export const fontBold16: TextStyle = {
  ...fontBold,
  fontSize: normalizeFontSize(16),
  lineHeight: I18nManager.isRTL ? verticalScale(26) : verticalScale(20),
  letterSpacing: 0.5,
};

export const fontBold18: TextStyle = {
  ...fontBold,
  fontSize: normalizeFontSize(18),
  lineHeight: I18nManager.isRTL ? verticalScale(26) : verticalScale(22),
  letterSpacing: 0.5,
};

export const fontBold20: TextStyle = {
  ...fontBold,
  fontSize: normalizeFontSize(20),
  lineHeight: I18nManager.isRTL ? verticalScale(28) : verticalScale(24),
  letterSpacing: 0.5,
};

export const fontButton2: TextStyle = {
  ...fontMedium,
  lineHeight: I18nManager.isRTL ? verticalScale(25) : verticalScale(17),
  fontSize: normalizeFontSize(15),
};

export const fontBody2: TextStyle = {
  ...fontRegular,
  fontSize: normalizeFontSize(16),
  lineHeight: I18nManager.isRTL ? verticalScale(24) : verticalScale(22),
  letterSpacing: 0.5,
};

export const fontTitleH6Bold: TextStyle = {
  ...fontBold18,
  lineHeight: I18nManager.isRTL ? verticalScale(40) : verticalScale(34),
  ...fontBold,
};
