import {touchGray} from '../../utils/Colors';
import {ACTIVE_OPACITY} from '../../utils/BaseUtils';
import React from 'react';
import {
  TouchableOpacity,
  Pressable,
  Platform,
  PressableProps,
  TouchableOpacityProps,
  View,
} from 'react-native';

const KMNativeTouchable = (
  props: JSX.IntrinsicAttributes &
    ((TouchableOpacityProps | Readonly<TouchableOpacityProps>) &
      PressableProps &
      React.RefAttributes<View>),
) => {
  const PlatFormTouchable =
    Platform.OS === 'android' ? Pressable : TouchableOpacity;
  return (
    <PlatFormTouchable
      accessible={true}
      accessibilityLabel={props.accessibilityLabel}
      testID={props.testID}
      activeOpacity={ACTIVE_OPACITY}
      android_ripple={{
        color: touchGray,
      }}
      focusable
      {...props}
    />
  );
};

export default KMNativeTouchable;
