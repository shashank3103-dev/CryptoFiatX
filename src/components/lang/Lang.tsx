import React from 'react';
import {
  I18nManager,
  NativeModules,
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';
import {useLocale} from '../../hooks/use-locale';
import styles from './Lang.styles';
import {setLocale} from '../../gate/AppStateGate';

export type AppLangProps = {
  style?: StyleProp<TextStyle>;
};

const AppLang: React.FC<AppLangProps> = () => {
  const {locale} = useLocale();

  const handleLangChange = () => {
    setTimeout(() => {
      setLocale(locale === 'en' ? 'ar' : 'en');
    }, 200);
  };
  return (
    <TouchableOpacity activeOpacity={1} onPress={handleLangChange}>
      <View style={styles.translate24pxParent}>
        <Text style={[styles.english, styles.englishTypo]}>
          {locale === 'en' ? 'Arabic' : 'English'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default AppLang;
