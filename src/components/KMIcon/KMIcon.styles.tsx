import {StyleSheet} from 'react-native';
import {horizontalScale, verticalScale} from '../../utils/responsive';

const stcIconStyles = StyleSheet.create({
  image: {
    resizeMode: 'contain',
    width: horizontalScale(24),
    height: verticalScale(24),
  },
});

export default stcIconStyles;
