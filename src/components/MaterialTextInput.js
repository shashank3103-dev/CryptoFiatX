/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {Image, Platform, StyleSheet, TextInput, View} from 'react-native';
import {APP_THEME_COLOR, BLACK, GRAY_400, RED, WHITE} from '../utils/Colors';
import KMText, {interRegular, small} from './KMText';
import {fontMedium14} from '../utils/fonts';

export const MaterialTextInput = props => {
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
    autoCapitalize = 'none',
    fontFamily = interRegular,
    pointerEvents = 'auto',
    onSubmitEditing,
    passwordRules,
    maxLength,
    isBackground = false,
    title,
    validationErrorMessage,
    rightIconStyle,
    leftAccessory,
  } = props;

  return (
    <View style={{width: '100%'}}>
      {title && (
        <KMText
          size={small}
          color={BLACK}
          style={{
            paddingStart: 10,
            marginTop: 10,
            ...fontMedium14,
          }}>
          {title}
        </KMText>
      )}

      <View
        style={
          isBackground === true
            ? styles.inputContainerStyle
            : styles.transparentInputContainerStyle
        }>
        <View
          style={{
            flexDirection: 'row',
            borderRadius: 50,
            padding: 2,
            borderWidth: 1,
            borderColor: GRAY_400,
            flex: 1,
          }}>
          <View
            style={{
              flex: 1,
              marginHorizontal: 4,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            {leftAccessory && leftAccessory}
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
              style={{
                flex: 1,
                color: BLACK,
                paddingVertical: 10,
              }}
              onPress={onPress}
              onFocus={onFocus}
              multiline={multiline}
              maxLength={maxLength}
              autoCapitalize={autoCapitalize}
              fontFamily={fontFamily}
              pointerEvents={pointerEvents}
            />
            <Image
              source={rightIcon}
              style={[
                rightIconStyle,
                {
                  marginHorizontal: 10,
                },
              ]}
            />
          </View>
        </View>
      </View>

      {console.log(validationErrorMessage !== '', validationErrorMessage)}

      {validationErrorMessage !== '' && (
        <KMText
          size={small}
          fontType={interRegular}
          color={RED}
          style={{
            flex: 1,
            marginHorizontal: 30,
            marginTop: 4,
          }}>
          {validationErrorMessage}
        </KMText>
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
    borderRadius: 50,
    paddingStart: 10,
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(0,0,0, 0.4)',
        shadowOffset: {height: 1, width: 1},
        shadowOpacity: 0.7,
        shadowRadius: 20,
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
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  editableText: {
    paddingVertical: 7,
    flex: 1,
    fontFamily: 'Poppins-Regular',
  },

  unEditableText: {
    flex: 1,
    color: 'black',
  },
});
