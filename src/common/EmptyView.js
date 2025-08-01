/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {StyleSheet, View} from 'react-native';
import KMText, {large, interMedium} from '../components/KMText';
import {BLACK} from '../utils/Colors';

export default function EmptyView(props) {
  const {title} = props;
  return (
    <View style={styles.container}>
      <KMText size={large} fontType={interMedium} color={BLACK}>
        {title}
      </KMText>
    </View>
  );
  M;
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    flex: 1,
    padding: 20,
  },
});
