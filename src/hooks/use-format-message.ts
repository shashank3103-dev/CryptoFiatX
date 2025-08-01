import {MessageDescriptor, useIntl} from 'react-intl';

export type FormatMessage = (
  descriptorOrId: MessageDescriptor | string,
  params?: {[key: string]: string | number | undefined},
) => string;

const useFormatMessage = (defaultMessage = ' '): FormatMessage => {
  const {formatMessage} = useIntl();

  return (
    descriptorOrId: MessageDescriptor | string = {
      id: defaultMessage,
    },
    params?: {[key: string]: string | number | undefined},
  ) => {
    const descriptor =
      typeof descriptorOrId === 'string'
        ? {id: descriptorOrId || defaultMessage}
        : {...descriptorOrId, id: descriptorOrId?.id || defaultMessage};
    return formatMessage(descriptor, params);
  };
};

export default useFormatMessage;
