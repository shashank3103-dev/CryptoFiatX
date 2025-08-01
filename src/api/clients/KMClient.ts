/* eslint-disable no-dupe-class-members */
import axios, {AxiosInstance, AxiosRequestConfig, Method} from 'axios';

import {RequestError, baseUrl} from '../../utils/BaseUtils';
import CONFIG from '../config';
import {getToken} from '../../App';

import {StaticAxios} from './StaticAxios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {store} from '../../redux/store';

export const getBaseHttpsURL = () => {
  const apiEnvironment = store.getState()?.userData?.apiEnvironment || 'PROD';
  let baseURL = '';
  if (apiEnvironment == 'PROD') {
    baseURL = CONFIG.API_ENVIRONMENTS.PROD.BASE_HTTPS_URL;
  } else {
    baseURL = CONFIG.API_ENVIRONMENTS.UAT.BASE_HTTPS_URL;
  }
  return baseURL;
};

export const httpClient = axios.create({
  baseURL: baseUrl,
  timeout: CONFIG.NETWORKING.REQUEST_TIMEOUT_MS,
});
export const httpKMClient = axios.create({
  baseURL: getBaseHttpsURL(),
  timeout: CONFIG.NETWORKING.REQUEST_TIMEOUT_MS,
});
var bearerToken = '';

AsyncStorage.getItem('accessToken').then(val => {
  if (val !== null) {
    bearerToken = val;
  }
});

//var isFirstTimeCAlled=true;
// Function that will be called to refresh authorization
export const refreshAuthLogic = async (failedRequest: {
  response: {config: {headers: {[x: string]: string}}};
}) => {
  await getToken().then(response => (bearerToken = response));
  return Promise.resolve();
};

class KMClient {
  private readonly _client: AxiosInstance;
  private readonly _apiUrl: string;
  private _baseUrl: string;
  private config: number;

  constructor(
    apiUrl: string,
    replaceBaseUrl: string = '',
    customClient: AxiosInstance = httpClient,
  ) {
    if (replaceBaseUrl != '') {
      this._client = httpKMClient;
    } else {
      this._client = customClient;
    }

    this._apiUrl = apiUrl;
    this._baseUrl = replaceBaseUrl != '' ? replaceBaseUrl : baseUrl;
    this.config = httpKMClient.interceptors.request.use(
      config => {
        config.headers['Cookie'] = `bearer=${bearerToken}`;
        config.headers['Accept'] = 'application/json';
        config.headers['Content-Type'] = 'application/json';

        //console.log('Header::::', JSON.stringify(config), getToken());

        return config;
      },
      error => {
        Promise.reject(error);
      },
    );

    httpKMClient.interceptors.response.use(x => {
      return x;
    });
  }

  get client(): AxiosInstance {
    return this._client;
  }

  get url() {
    return `${this._baseUrl}${this._apiUrl}`;
  }

  private async req(
    url: string,
    method: Method,
    data: undefined | any,
    config?: Exclude<AxiosRequestConfig, 'url' | 'method' | 'data'> | any,
    transformData?: (a: any) => any,
  ) {
    await getToken().then(response => (bearerToken = response));

    try {
      const response = await this._client.request({
        url,
        method,
        data,
        baseURL: this.url,
        ...config,
      });

      if (__DEV__) {
        data != undefined
          ? console.log('Input Data: ' + JSON.stringify(data))
          : console.log('Input Data: NA');
        console.log('Response:: ', JSON.stringify(response?.data));
      }
      return transformData ? transformData(response.data) : response.data;
    } catch (err) {
      if (bearerToken == '' || bearerToken == null) {
        console.log('Token is not set');
        await getToken().then(response => (bearerToken = response));
      }

      data != undefined
        ? console.log('Input Data: ' + JSON.stringify(data))
        : console.log('Input Data: NA');
      console.log('Failed API call: ' + method + ' ' + this._apiUrl + url);

      console.log(
        'Error status code: ' + JSON.stringify(err?.response?.status),
      );

      return {
        error: err?.response?.data || 'Unknown Error Occured',
        original: err,
        statusCode: err?.response?.status,
      };
    }
  }

  get<T>(
    url: string,
    transformData?: undefined,
    config?: AxiosRequestConfig,
    skipCache?: boolean,
  ): Promise<T | RequestError>;
  get<T, R>(
    url: string,
    transformData: (t: T) => R,
    config?: AxiosRequestConfig,
    skipCache?: boolean,
  ): Promise<R | RequestError>;

  async get(
    url: string,
    transformData?: (a: any) => any,
    config?: AxiosRequestConfig,
    skipCache?: boolean,
  ) {
    return this.req(
      url,
      'GET',
      undefined,
      (config = {...config, cancelToken: StaticAxios.source.token}),
      transformData,
    );
  }

  options<T>(
    url: string,
    transformData?: undefined,
    config?: AxiosRequestConfig,
  ): Promise<T | RequestError>;
  options<T, R>(
    url: string,
    transformData: (t: T) => R,
    config?: AxiosRequestConfig,
  ): Promise<R | RequestError>;

  async options(
    url: string,
    transformData?: (a: any) => any,
    config?: AxiosRequestConfig,
  ) {
    console.log(`${this._apiUrl}${url}`);
    return this.req(url, 'OPTIONS', undefined, config, transformData);
  }

  delete<T>(
    url: string,
    data: any,
    transformData?: undefined,
    config?: AxiosRequestConfig,
  ): Promise<T | RequestError>;
  delete<T, R>(
    url: string,
    data: any,
    transformData: (t: T) => R,
    config?: AxiosRequestConfig,
  ): Promise<R | RequestError>;

  async delete(
    url: string,
    data: any,
    transformData?: (a: any) => any,
    config?: AxiosRequestConfig,
  ) {
    console.log(`${this._apiUrl}${url}`);
    return this.req(url, 'DELETE', data, config, transformData);
  }

  head<T>(
    url: string,
    transformData?: undefined,
    config?: AxiosRequestConfig,
  ): Promise<T | RequestError>;
  head<T, R>(
    url: string,
    transformData: (t: T) => R,
    config?: AxiosRequestConfig,
  ): Promise<R | RequestError>;

  async head(
    url: string,
    transformData?: (a: any) => any,
    config?: AxiosRequestConfig,
  ) {
    console.log(`${this._apiUrl}${url}`);
    return this.req(url, 'HEAD', undefined, config, transformData);
  }

  post<T>(
    url: string,
    data: any,
    transformData?: undefined,
    config?: AxiosRequestConfig,
  ): Promise<T | RequestError>;
  post<T, R>(
    url: string,
    data: any,
    transformData: (t: T) => R,
    config?: AxiosRequestConfig,
  ): Promise<R | RequestError>;

  async post(
    url: string,
    data: any,
    transformData?: (a: any) => any,
    config?: AxiosRequestConfig,
  ) {
    console.log(`${this._apiUrl}${url}`);
    return this.req(
      url,
      'POST',
      data,
      (config = {...config, cancelToken: StaticAxios.source.token}),
      transformData,
    );
  }

  put<T>(
    url: string,
    data: any,
    transformData?: undefined,
    config?: AxiosRequestConfig,
  ): Promise<T | RequestError>;
  put<T, R>(
    url: string,
    data: any,
    transformData: (t: T) => R,
    config?: AxiosRequestConfig,
  ): Promise<R | RequestError>;

  async put(
    url: string,
    data: any,
    transformData?: (a: any) => any,
    config?: AxiosRequestConfig,
  ) {
    console.log(`${this._apiUrl}${url}`);
    return this.req(url, 'PUT', data, config, transformData);
  }

  patch<T>(
    url: string,
    data: any,
    transformData?: undefined,
    config?: AxiosRequestConfig,
  ): Promise<T | RequestError>;
  patch<T, R>(
    url: string,
    data: any,
    transformData: (t: T) => R,
    config?: AxiosRequestConfig,
  ): Promise<R | RequestError>;

  async patch(
    url: string,
    data: any,
    transformData?: (a: any) => any,
    config?: AxiosRequestConfig,
  ) {
    console.log(`${this._apiUrl}${url}`);
    return this.req(url, 'PATCH', data, config, transformData);
  }
}

export default KMClient;
