import {useEffect, useState, useRef} from 'react';
import {Animated} from 'react-native';
import {TRANSITION_DURATION} from '../utils/BaseUtils';

export const useSwitchColor = (
  color = 'black',
  duration: number = TRANSITION_DURATION,
): Animated.AnimatedInterpolation => {
  const [animation] = useState(new Animated.Value(0));
  const currentColor = useRef(color);

  useEffect(() => {
    animation.setValue(0);

    Animated.timing(animation, {
      toValue: 1,
      duration,
      useNativeDriver: false,
    }).start(() => (currentColor.current = color));
  }, [animation, duration, color]);

  return animation.interpolate({
    inputRange: [0, 1],
    outputRange: [currentColor.current, color],
  });
};

export default useSwitchColor;
