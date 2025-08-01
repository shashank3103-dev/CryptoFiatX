import {StyleSheet} from 'react-native';
import {BLACK, WHITE} from '../../utils/Colors';
import {interSemiBold} from '../KMText';

const styles = StyleSheet.create({
  language: {
    color: BLACK,
  },
  translate24pxParent: {
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 4,
    elevation: 4,
    shadowOpacity: 1,
    borderRadius: 30,
    width: 90,
    paddingHorizontal: 9,
    paddingVertical: 0,
    backgroundColor: WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  translate24pxIcon: {
    width: 16,
    height: 16,
  },
  english: {
    lineHeight: 28,
    fontFamily: interSemiBold,
    color: '#49454f',
    marginLeft: 6,
    fontWeight: '600',
  },
  englishTypo: {
    textAlign: 'center',
    fontSize: 14,
  },
});

export default styles;
