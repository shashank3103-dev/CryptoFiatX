import {ParamListBase} from '@react-navigation/routers';
import {GestureResponderEvent} from 'react-native';

export type Falsy = false | 0 | '' | null | undefined;

export type IndexedMap<T> = {[key: string]: T};
export type ItemGroup<T> = {group: string; items: T[]};
export type NullableFields<T> = {
  [P in keyof T]: T[P] | null;
};

export type MappedObject<T> = {
  [P in keyof T]: T[P];
};

export type NotNull<T> = Exclude<T, null>;

export type RecursivePartial<T> = {
  [P in keyof T]?: T[P] extends (infer U)[]
    ? RecursivePartial<U>[]
    : T[P] extends object
    ? RecursivePartial<T[P]>
    : T[P];
};

export type ClickHandler = () => void;

export type RequestError = {
  error: string;
  original: Error;
};

export type GenericListItem<T> = {
  label: string;
  value: T;
};

export type DropdownOption<T = any> = {
  value: T;
  label: string;
};

export type ValueOf<T> = T[keyof T];

export type RawValidationRule = {
  validation: string;
  message: string;
};

export type ValidationRule = {
  rule: RegExp;
  message: string;
};

export type ValidationResult = {
  message: string;
  state: boolean;
};

export type SimpleResponse = SimpleSuccessResponse | SimpleFailureResponse;

export type BooleanResponse = SimpleBooleanResponse;

export type SimpleBooleanResponse = {
  useNewEpayment: boolean;
  applePayMobile: boolean;
  baityUrl: string;
};
export type SimpleSuccessResponse = {
  statusCode: 0 | '0';
  statusMessage?: string;
};
export type SimpleFailureResponse = {
  statusCode: 1 | '1';
  errorMessage: string;
};

export type KmRouteProps<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList,
> = ParamList[RouteName] extends undefined ? undefined : ParamList[RouteName];

export type OnPressType = (evt?: GestureResponderEvent) => void;
