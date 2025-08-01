import React from 'react';
import {StyleProp, View, Text, ViewStyle, Image} from 'react-native';

import styles from './KMScreenHeader.styles';
import {dark, touchGray} from '../../utils/Colors';
import KMNativeTouchable from '../../components/KMNativeTouchable';
import {OnPressType} from '../../utils/types';
import {pngIcons} from '../../images/pngIcons';

type KMScreenHeaderProps = {
  title?: string;
  onPressLeft?: OnPressType;
  onPressRight?: OnPressType;
  leftAccessory?: JSX.Element;
  leftAccessoryColor?: string;
  rightAccessory?: JSX.Element;
  style?: StyleProp<ViewStyle>;
  linkLabel?: string;
  closable?: boolean;
  color?: string;
  linkLabelColor?: string;
  fullImage?: boolean;
  isLightMode?: boolean;
};

const KMScreenHeader: React.FC<KMScreenHeaderProps> = ({
  title,
  onPressLeft,
  onPressRight,
  style,
  leftAccessory,
  rightAccessory,
  linkLabel,
  color = dark,
  closable = false,
  linkLabelColor,
  isLightMode = false,
}) => {
  const titleForTest = title || 'header';
  const closeOrBack = closable ? 'close' : 'back';
  return (
    <View style={[styles.wrapper, style]}>
      <KMNativeTouchable
        accessibilityLabel={`${titleForTest}-${closeOrBack}`}
        testID={`${titleForTest}-${closeOrBack}`}
        android_ripple={{color: touchGray, borderless: true}}
        onPress={onPressLeft}
        style={styles.back}>
        {leftAccessory ? (
          leftAccessory
        ) : (
          <Image source={pngIcons.arrowBack} style={styles.icon} />
        )}
      </KMNativeTouchable>

      <Text style={styles.title}>{title}</Text>

      {!!onPressRight && (
        <KMNativeTouchable
          android_ripple={{color: touchGray, borderless: true, radius: 25}}
          style={styles.iconRight}
          onPress={onPressRight}>
          {rightAccessory ? (
            rightAccessory
          ) : linkLabel ? (
            <Text style={[styles.linkLabel, {color: linkLabelColor || color}]}>
              {linkLabel}
            </Text>
          ) : null}
        </KMNativeTouchable>
      )}
      {!onPressRight && rightAccessory ? (
        <View style={styles.iconRight}>{rightAccessory}</View>
      ) : null}
    </View>
  );
};

export default KMScreenHeader;
