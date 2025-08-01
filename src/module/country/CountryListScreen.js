/* eslint-disable react/no-unstable-nested-components */
import React, {useState} from 'react';
import {FlatList, Image, View} from 'react-native';
import styles from './CountryListScreen.styles';
import KMText, {medium} from '../../components/KMText';
import {fontBold20, fontRegular14} from '../../utils/fonts';
import useFormatMessage from '../../hooks/use-format-message';
import {WHITE} from '../../utils/Colors';
import {KMButton} from '../../components/KMButton';
import {windowWidth} from '../../utils/scaling';
import BaseView from '../../views/BaseView';
import {useNavigation} from '@react-navigation/native';

const CountryListScreen = () => {
  const navigation = useNavigation();

  const formatMessage = useFormatMessage();
  const [loading, setLoading] = useState();

  const country = require('../../raw/country.json');

  const handleBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const CountryItem = ({item}) => (
    <View style={styles.countryItem}>
      <KMText size={medium} style={fontRegular14}>
        {item?.name}
      </KMText>
      {/* <Image source={india} style={styles.countryImage} /> */}
    </View>
  );

  return (
    <BaseView
      loading={loading}
      onBack={handleBack}
      headerTitle="Country"
      floatingElement={
        <KMButton
          title={formatMessage('auth.proceed')}
          textColor={WHITE}
          marginTop={30}
          marginBottom={10}
          borderRadius={25}
          onPress={() => navigation.navigate('NeedHelp')}
          width={windowWidth - 30}
        />
      }>
      <View style={styles.container}>
        <FlatList
          data={country}
          renderItem={({item}) => <CountryItem item={item} />}
          keyExtractor={item => item.id}
        />
      </View>
    </BaseView>
  );
};

export default CountryListScreen;
