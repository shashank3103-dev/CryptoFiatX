import React, {ReactNode} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleProp,
  Text,
  View,
  ViewStyle,
  SafeAreaView,
} from 'react-native';

import styles from './BaseView.styles';
import StcScreenHeader from '../../views/StcScreenHeader';
import {purple} from '../../utils/Colors';
import {SafeAreaView as ContextSafeAreaView} from 'react-native-safe-area-context';
import Loader from '../../common/LoaderIndicator';

type BaseViewCommonProps = {
  loading?: boolean;
  title?: string;
  titleStyle?: StyleProp<ViewStyle>;
  subtitle?: string;
  subtitleStyle?: StyleProp<ViewStyle>;
  planname?: string;
  newlinechoosenumber?: boolean;
  floatingElement?: ReactNode;
  color?: string;
  leftAccessoryColor?: string;
  ContainerComponent?: React.ComponentType;
  containerStyle?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  wrapperStyle?: StyleProp<ViewStyle>;
  useSafeContextFallBack?: boolean;
};
type BaseViewDefaultHeaderProps = {
  onBack: () => void;
  closable?: boolean;
  headerTitle: string;
  customHeaderElement?: never;
  leftAccessoryColor?: string;
  useSafeContextFallBack?: boolean;
} & BaseViewCommonProps;

type BaseViewCustomHeaderProps = {
  customHeaderElement: React.ReactNode;
  onBack?: never;
  closable?: never;
  headerTitle?: never;
} & BaseViewCommonProps;

export type BaseViewProps =
  | BaseViewDefaultHeaderProps
  | BaseViewCustomHeaderProps;

const BaseView: React.FC<BaseViewProps> = ({
  onBack,
  loading,
  closable,
  headerTitle,
  title,
  titleStyle,
  subtitle,
  floatingElement,
  ContainerComponent = ScrollView,
  containerStyle,
  contentContainerStyle,
  customHeaderElement,
  wrapperStyle,
  children,
  color,
  leftAccessoryColor = purple,
  useSafeContextFallBack = false,
}) => {
  const SafeAreaFallback = useSafeContextFallBack
    ? ContextSafeAreaView
    : SafeAreaView;

  return (
    <SafeAreaFallback style={[styles.wrapper, wrapperStyle]}>
      {customHeaderElement || (
        <View style={color ? {backgroundColor: color} : {}}>
          <StcScreenHeader
            closable={closable}
            title={headerTitle}
            onPressLeft={onBack}
            leftAccessoryColor={leftAccessoryColor}
          />
        </View>
      )}
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ContainerComponent
          style={containerStyle}
          contentContainerStyle={contentContainerStyle}>
          {(!!title || !!subtitle) && (
            <View style={styles.textContent}>
              {!!title && (
                <Text style={[styles.title, titleStyle]}>{title}</Text>
              )}
            </View>
          )}

          {children}
        </ContainerComponent>

        <View>{floatingElement}</View>
      </KeyboardAvoidingView>
      <Loader style={styles.loader} visible={!!loading} />
    </SafeAreaFallback>
  );
};

export default BaseView;
