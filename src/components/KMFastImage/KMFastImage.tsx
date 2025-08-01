import React, {useContext, useState} from 'react';
import FastImage, {FastImageProps} from 'react-native-fast-image';
import {I18nContext} from '../../hooks/use-locale';
import {india} from '../../images/pngIcons';

type StcFastImageProps = {
  uri: string;
} & Partial<FastImageProps>;

const getFallbackUrl = () => {
  let fallbackIcon = india;

  return fallbackIcon;
};

const StcFastImage: React.FC<StcFastImageProps> = ({uri, ...props}) => {
  const locale = useContext(I18nContext);

  const onError = () => {
    setImageSource(getFallbackUrl());
  };

  const [imageSource, setImageSource] = useState({
    uri: uri,
    headers: {'Accept-Language': locale.locale},
  });

  if (imageSource) {
    return <FastImage source={imageSource} onError={onError} {...props} />;
  } else {
    return <></>;
  }
};

export default StcFastImage;
