/* eslint-disable @typescript-eslint/no-var-requires */

import {I18nManager} from 'react-native';

const icons = {
  user: require('./icons/user.png'),
  india: require('./icons/india.png'),
  bottomArrow: require('./icons/bottomArrow.png'),
  arrowBack: require('./icons/arrowBack.png'),
  profileSetting: require('./icons/profileSetting.png'),
};

type AssetsIcons = typeof icons;

const pngIcons: AssetsIcons = new Proxy(icons, {
  get: (target: AssetsIcons, name: keyof AssetsIcons) => {
    if (I18nManager.isRTL && target[`${name}RTL` as keyof AssetsIcons]) {
      return target[`${name}RTL` as keyof AssetsIcons];
    }
    return target[name];
  },
});

export {pngIcons};
