import {StyleSheet} from 'react-native';
import {dark, offWhite, white} from '../../utils/Colors';
import {fontBody2, fontBold, fontTitleH6Bold} from '../../utils/fonts';
import {rtlAlign} from '../../utils/typography';

const styles = StyleSheet.create({
  statusBar: {
    flex: 1,
    backgroundColor: offWhite,
  },
  wrapper: {
    flex: 1,
    backgroundColor: white,
  },
  container: {
    flex: 1,
  },
  inputWrapper: {
    flex: 1,

    marginTop: 20,
    paddingHorizontal: 20,
  },
  textContent: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  planNameContentRow: {
    flexDirection: 'row',
    width: '100%',
  },
  planNameContentRowText: {
    flexDirection: 'column',
    width: '80%',
  },
  inputWrap: {
    ...fontBody2,
    color: dark,
  },
  title: {
    ...fontTitleH6Bold,
    color: dark,
    marginVertical: 10,

    ...rtlAlign,
  },
  subtitle: {
    ...fontBody2,
    color: dark,

    ...rtlAlign,
  },
  subtitleBold: {
    ...fontBold,
  },
  list: {
    marginTop: 25,
  },
  icon: {
    marginRight: 10,
  },

  loader: {
    backgroundColor: offWhite,
  },
});

export default styles;
