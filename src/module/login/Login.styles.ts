import {StyleSheet} from 'react-native';
import {dark, WHITE} from '../../utils/Colors';
import {fontRegular10, fontRegular14} from '../../utils/fonts';

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: WHITE,
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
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
  policyLabel: {
    ...fontRegular10,
    textAlign: 'center',
    lineHeight: 16,
    color: dark,
  },
  descLabel: {
    ...fontRegular14,
    color: dark,
    marginTop: 10,
  },
});

export default styles;
