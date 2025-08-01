import React, {useState} from 'react';
import {SafeAreaView, View, Image} from 'react-native';
import styles from './Login.styles';
import KMText, {medium} from '../../components/KMText';
import {
  fontBold14,
  fontBold16,
  fontBold20,
  fontRegular14,
} from '../../utils/fonts';
import useFormatMessage from '../../hooks/use-format-message';
import {pngIcons} from '../../images/pngIcons';
import {MaterialTextInput} from '../../components/MaterialTextInput';
import {APP_THEME_COLOR, BLACK, WHITE} from '../../utils/Colors';
import {KMButton} from '../../components/KMButton';
import {windowWidth} from '../../utils/scaling';
import {useNavigation} from '@react-navigation/native';
import KMNativeTouchable from '../../components/KMNativeTouchable';

const Login = () => {
  const navigation = useNavigation();
  const formatMessage = useFormatMessage();
  const [mobileNumber, setMobileNumber] = useState();

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.container}>
        <View style={styles.loginView}>
          <View style={[styles.loginView, {flex: 1}]}>
            <KMText size={medium} style={fontBold20}>
              {formatMessage('auth.loginAccount')}
            </KMText>
            <Image source={pngIcons.user} style={styles.image} />
          </View>
          <KMNativeTouchable
            onPress={() => navigation.navigate('CountryListScreen')}
            style={styles.countryView}>
            <Image source={pngIcons.india} style={styles.countryImage} />
            <Image source={pngIcons.bottomArrow} style={styles.arrow} />
          </KMNativeTouchable>
        </View>

        <KMText size={medium} style={styles.descLabel}>
          {formatMessage('auth.desc')}
        </KMText>

        <View style={styles.centerView}>
          <MaterialTextInput
            placeHolderText={'1234567890'}
            value={mobileNumber}
            title={formatMessage('auth.phoneNumber')}
            onChange={text => {
              setMobileNumber(text);
            }}
            titleColor={BLACK}
            keyboardType="number"
            maxLength={10}
            leftAccessory={
              <View style={styles.countryCodeText}>
                <KMText size={medium} style={fontBold14}>
                  +91
                </KMText>
              </View>
            }
          />

          <View style={styles.margin} />

          <KMNativeTouchable onPress={() => navigation.navigate('NeedHelp')}>
            <KMText size={medium} style={fontRegular14}>
              {formatMessage('auth.needHelp')}
            </KMText>
          </KMNativeTouchable>

          <KMButton
            title={formatMessage('auth.proceed')}
            textColor={WHITE}
            marginTop={10}
            marginBottom={10}
            borderRadius={25}
            onPress={() => navigation.navigate('NeedHelp')}
            width={windowWidth - 30}
          />

          <KMText size={medium} style={fontBold16} color={APP_THEME_COLOR}>
            {formatMessage('auth.skip')}
          </KMText>
        </View>

        <View>
          <KMText size={medium} style={styles.policyLabel}>
            {formatMessage('auth.privacyPolicy')}
          </KMText>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Login;
