import {StyleSheet} from 'react-native';
import {dark, WHITE} from '../../utils/Colors';
import {fontRegular14} from '../../utils/fonts';

const styles = StyleSheet.create({
  container: {
    backgroundColor: WHITE,
    flex: 1,
    paddingHorizontal: 20,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  countryImage: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
    marginStart: 16,
  },
});

export default styles;
