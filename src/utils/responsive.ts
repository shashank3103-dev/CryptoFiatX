import {Dimensions, PixelRatio, Platform} from 'react-native';
const {width, height} = Dimensions.get('window');

//Guideline sizes are based on standard ~5" screen mobile device
const guidelineBaseWidth = 375; // need to make sure form designer
const guidelineBaseHeight = 812; // need to make sure form designer

export const horizontalScale = (size: number) =>
  Platform.isPad ? (width / guidelineBaseWidth) * size : size;
export const verticalScale = (size: number) =>
  Platform.isPad ? (height / guidelineBaseHeight) * size : size;
export const normalizeFontSize = (size: number) =>
  //812 is the height for iphoneX as this is the stable and our design
  Platform.isPad
    ? PixelRatio.roundToNearestPixel(
        (size - 1) * (height / guidelineBaseHeight),
      )
    : size;
