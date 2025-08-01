import {TransitionPresets} from '@react-navigation/stack';
import {IS_ANDROID} from '../utils/BaseUtils';

export const closableScreenOptions = {
  ...(IS_ANDROID
    ? TransitionPresets.RevealFromBottomAndroid
    : TransitionPresets.ModalSlideFromBottomIOS),
  gestureResponseDistance: {horizontal: 0, vertical: 0},
};

export const slidingScreenOptions = {
  ...TransitionPresets.SlideFromRightIOS,
};
