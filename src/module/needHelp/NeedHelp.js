import React, {useState} from 'react';
import {SafeAreaView, View, Image} from 'react-native';
import styles from './NeedHelp.styles';
import KMText, {medium} from '../../components/KMText';
import {
  fontBold14,
  fontBold16,
  fontBold20,
  fontRegular14,
} from '../../utils/fonts';
import useFormatMessage from '../../hooks/use-format-message';
import {bottomArrow, india, user} from '../../images/pngIcons';
import {MaterialTextInput} from '../../components/MaterialTextInput';
import {APP_THEME_COLOR, BLACK, WHITE} from '../../utils/Colors';
import {KMButton} from '../../components/KMButton';
import {windowWidth} from '../../utils/scaling';
import BaseView from '../../views/BaseView';
import {useNavigation} from '@react-navigation/native';

const NeedHelp = () => {
  const navigation = useNavigation();

  const formatMessage = useFormatMessage();
  const [mobileNumber, setMobileNumber] = useState();
  const [loading, setLoading] = useState();

  const handleBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  return (
    <BaseView loading={loading} onBack={handleBack}>
      <View style={styles.container}>
        <KMText size={medium} style={fontBold20}>
          {formatMessage('auth.tourbleLogginIn')}
        </KMText>

        <KMText size={medium} style={styles.descLabel}>
          {formatMessage('auth.tourbleLogginInDesc')}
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

          <KMButton
            title={formatMessage('auth.proceed')}
            textColor={WHITE}
            marginTop={30}
            marginBottom={10}
            borderRadius={25}
            onPress={() => navigation.navigate('NeedHelp')}
            width={windowWidth - 30}
          />
        </View>
      </View>
    </BaseView>
  );
};

export default NeedHelp;
