/* eslint-disable react-native/no-inline-styles */
import React, {Component} from 'react';
import {Text} from 'react-native';
import {BLACK} from '../utils/Colors';
import {styleFontSize} from '../utils/typography';

export const interBold = 'Inter-Bold';
export const interLight = 'Inter-Light';
export const interMedium = 'Inter-Medium';
export const interRegular = 'Inter-Regular';
export const interSemiBold = 'Inter-Medium';

export const extraSmall = 'extraSmall';
export const small = 'small';
export const medium = 'medium';

export const large = 'large';
export const xLarge = 'xLarge';
export const xxLarge = 'xxLarge';

export default class KMText extends Component {
  getSize() {
    const {size} = this.props;
    switch (size) {
      case 'extraSmall':
        return styleFontSize.extraSmall;
      case 'small':
        return styleFontSize.small;
      case 'large':
        return styleFontSize.large;
      case 'xLarge':
        return styleFontSize.xLarge;
      case 'xxLarge':
        return styleFontSize.xxLarge;
      case 'medium':
        return styleFontSize.medium;
      default:
        return styleFontSize.medium;
    }
  }

  render() {
    const {children, color, style, numberOfLines, fontType} = this.props;
    return (
      <Text
        numberOfLines={numberOfLines}
        {...this.props}
        style={[
          {
            color: color == null ? BLACK : color,
            fontFamily: fontType,
            flexWrap: 'wrap',
            includeFontPadding: false,
            ...this.getSize(),
            ...style,
          },
        ]}>
        {children}
      </Text>
    );
  }
}
