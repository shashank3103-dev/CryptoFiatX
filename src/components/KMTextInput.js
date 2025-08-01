/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {
  APP_THEME_COLOR,
  BLACK,
  GRAY_300,
  GRAY_600,
  WHITE,
} from '../utils/Colors';

/**
 *
 * @param {*} props
 * This is a common input field.
 * If you pass the  @param props.leftIcon , Left icon will be display.
 * If you pass the  @param props.rightIcon , Right icon will be display.
 */
export const KMTextInput = props => {
  const {
    keyboardType,
    placeHolderText,
    value,
    onChange,
    secureTextEntry,
    editable,
    contentType,
    returnKeyType,
    multiline = false,
    textContentType = 'none',
    numberOfLines = 1,
    onPress,
    onFocus,
    ref,
    onBlur,
    rightIcon,
    height,
    leftIcon,
    onRightPress,
    autoCapitalize = 'none',
    fontFamily = 'Poppins-Regular',
    pointerEvents = 'auto',
    onSubmitEditing,
    passwordRules,
    rightText,
    maxLength,
    isBackground = true,
  } = props;

  return (
    <View
      style={
        isBackground === true
          ? styles.inputContainerStyle
          : styles.transparentInputContainerStyle
      }>
      {leftIcon && (
        <Image
          source={leftIcon}
          style={{resizeMode: 'contain', width: 25, height: 25}}
        />
      )}

      <TextInput
        placeholder={placeHolderText}
        contentType={contentType}
        value={value}
        ref={ref}
        onBlur={onBlur}
        passwordRules={passwordRules}
        textContentType={textContentType}
        onChangeText={onChange}
        onSubmitEditing={onSubmitEditing}
        numberOfLines={numberOfLines}
        keyboardType={
          keyboardType === 'number'
            ? 'number-pad'
            : keyboardType && keyboardType != ''
            ? keyboardType
            : 'default'
        }
        secureTextEntry={secureTextEntry}
        editable={editable}
        returnKeyType={returnKeyType}
        style={editable === false ? styles.unEditableText : styles.editableText}
        onPress={onPress}
        onFocus={onFocus}
        height={height}
        multiline={multiline}
        maxLength={maxLength}
        autoCapitalize={autoCapitalize}
        fontFamily={fontFamily}
        pointerEvents={pointerEvents}
      />

      {rightIcon && (
        <TouchableOpacity
          style={{flexDirection: 'row', alignItems: 'center'}}
          onPress={onRightPress}>
          {rightText && (
            <Text style={{marginRight: 10, color: GRAY_600}}>{rightText}</Text>
          )}
          <Image
            source={rightIcon}
            style={{
              resizeMode: 'contain',
              width: 25,
              height: 25,
              marginRight: 10,
            }}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainerStyle: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: WHITE,
    borderRadius: 14,
    marginTop: 10,
    paddingStart: 10,
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(0,0,0, 0.4)',
        shadowOffset: {height: 1, width: 1},
        shadowOpacity: 0.7,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
    borderColor: APP_THEME_COLOR,
    borderWidth: 1,
  },
  transparentInputContainerStyle: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editableText: {
    paddingVertical: 10,
    flex: 1,
    fontFamily: 'Poppins-Regular',
    paddingStart: 10,
    color: BLACK,
  },

  unEditableText: {
    paddingVertical: 10,
    marginStart: 5,
    flex: 1,
    color: 'black',
  },
});
