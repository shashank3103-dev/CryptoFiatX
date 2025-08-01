import {StyleSheet} from 'react-native';
import {dark, WHITE} from '../../utils/Colors';
import {fontRegular10, fontRegular14} from '../../utils/fonts';

const styles = StyleSheet.create({
  container: {
    backgroundColor: WHITE,
    flex: 1,
    paddingHorizontal: 20,
  },
  loginView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginStart: 10,
  },
  countryImage: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
    marginStart: 16,
  },
  arrow: {
    width: 10,
    height: 10,
    resizeMode: 'contain',
  },
  countryView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerView: {
    alignItems: 'center',
    marginTop: 50,
    flex: 1,
  },
  countryCodeText: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  margin: {marginTop: 40},

  descLabel: {
    ...fontRegular14,
    color: dark,
    marginTop: 10,
  },
});

export default styles;
