import React from 'react';
import {ActivityIndicator, View, StyleSheet} from 'react-native';
import {APP_THEME_COLOR, COLOR_BLACK_OPACITY} from '../utils/Colors';
import {windowHeight} from '../utils/scaling';

const Loader = props => {
  const {loading} = props;
  return loading ? (
    <View style={styles.loaderContainer}>
      <View style={styles.indicator}>
        <ActivityIndicator
          size={'large'}
          animating={loading}
          color={APP_THEME_COLOR}
        />
      </View>
    </View>
  ) : null;
};

const styles = StyleSheet.create({
  loaderContainer: {
    width: '100%',
    height: windowHeight,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: COLOR_BLACK_OPACITY,
    color: 'red',
  },
  indicator: {
    height: 40,
    width: 40,
    borderRadius: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
});

export default Loader;
