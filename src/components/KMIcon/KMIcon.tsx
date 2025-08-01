import React from 'react';
import {
  Animated,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
} from 'react-native';

import useSwitchColor from '../../hooks/use-switch-color';
import stcIconStyles from './KMIcon.styles';
import FastImage from 'react-native-fast-image';
import StcFastImage from '../KMFastImage';
import StcSvgUri from '../KMSvgUri';
import {pngIcons} from '../../images/pngIcons';
import {iconUrl} from '../../utils/BaseUtils';

export type KMIconSource = ImageSourcePropType | string;

type IconColoredProps = {
  source: KMIconSource;
  color?: string;
  style?: Animated.WithAnimatedValue<StyleProp<ImageStyle>>;
  colorTransitionDuration?: number;
  [key: string]: any;
  resizeMode?: any;
};
const hasExtension = (name: string) => name.split('.').length > 1;

const renderSourceIcon = (
  source: ImageSourcePropType,
  color: Animated.AnimatedInterpolation | undefined,
  props: any,
  style?: Animated.WithAnimatedValue<StyleProp<ImageStyle>>,
) => (
  <Animated.Image
    style={[stcIconStyles.image, style, color && {tintColor: color}]}
    source={source}
    {...props}
  />
);

const StcIcon: React.FC<IconColoredProps> = ({
  source,
  color,
  style,
  colorTransitionDuration,
  resizeMode,
  ...props
}) => {
  const interpolatedColor = useSwitchColor(color, colorTransitionDuration);

  source = source == 'transaction' ? 'paid_by_me' : source;

  if (typeof source === 'string') {
    if (source.includes('.svg')) {
      try {
        return <StcSvgUri style={style} source={source} />;
      } catch (error) {
        return undefined;
      }
    } else if (hasExtension(source) && source.includes('https://')) {
      return (
        <StcFastImage
          tintColor={color}
          uri={source}
          resizeMode={resizeMode || FastImage.resizeMode.contain}
          style={[stcIconStyles.image, style]}
        />
      );
    } else if (hasExtension(source)) {
      return (
        <StcFastImage
          tintColor={color}
          uri={iconUrl(source)}
          resizeMode={resizeMode || FastImage.resizeMode.contain}
          style={[stcIconStyles.image, style as any]}
        />
      );
    }
    return renderSourceIcon(
      (pngIcons as any)[source],
      color ? interpolatedColor : undefined,
      props,
      style,
    );
  } else {
    return renderSourceIcon(
      source,
      color ? interpolatedColor : undefined,
      props,
      style,
    );
  }
};

export default StcIcon;
