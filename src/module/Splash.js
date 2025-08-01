/* eslint-disable react-native/no-inline-styles */
import React, {useEffect} from 'react';
import {View} from 'react-native';
import {APP_THEME_COLOR, BLACK, WHITE} from '../utils/Colors';
import KMText, {interSemiBold, xxLarge} from '../components/KMText';

const Splash = props => {
  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    setTimeout(() => {
      props.navigation.reset({
        index: 0,
        routes: [{name: 'Login'}],
      });
    }, 3000);
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: WHITE,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <KMText size={xxLarge} fontType={interSemiBold} color={BLACK}>
        Crypto
        <KMText size={xxLarge} fontType={interSemiBold} color={APP_THEME_COLOR}>
          FiatX
        </KMText>
      </KMText>
    </View>
  );
};
export default Splash;
