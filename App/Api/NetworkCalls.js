import {Platform} from 'react-native';
import {BASE_URL} from './ApiRoutes';
import axios from 'axios';
import {store} from '../Redux/store';

const getKey = () => {
  return store?.getState()?.userData?.apiKey ?? '';
};

const apiRequest = (
  method = '',
  apiRoute = '',
  data = null,
  contentType = 'application/json',
  customHeaders = {},
) => {
  const url = `${BASE_URL}${apiRoute}`;
  const apiKey = getKey();
  const headers = {
    Accept: 'application/json',
    'Content-Type': contentType,
    ...(apiKey && {'x-api-key': apiKey}),
    ...customHeaders,
  };

  const config = {
    method,
    url,
    headers,
    data,
  };

  return axios.request(config);
};

export const IOSRequest = (
  method = '',
  apiRoute,
  data = null,
  contentType = 'application/json',
  customHeaders = {},
) => {
  const apiKey = getKey();
  let config = {
    method: method,
    url: `${BASE_URL}${apiRoute}`,
    headers: {
      Accept: 'application/json',
      'x-api-key': apiKey,
    },
    data: data || '',
  };

  return axios.request(config);
};

const platformAwareRequest = (
  method,
  apiRoute,
  data,
  contentType,
  customHeaders,
) => {
  return Platform.OS === 'ios'
    ? IOSRequest(method, apiRoute, data, contentType, customHeaders)
    : apiRequest(method, apiRoute, data, contentType, customHeaders);
};

// API methods using x-api-key
export const getRequest = (apiRoute, contentType, customHeaders) =>
  platformAwareRequest('GET', apiRoute, null, contentType, customHeaders);

export const postRequest = (apiRoute, data, contentType, customHeaders) =>
  platformAwareRequest('POST', apiRoute, data, contentType, customHeaders);

export const putRequest = (apiRoute, data, contentType, customHeaders) =>
  platformAwareRequest('PUT', apiRoute, data, contentType, customHeaders);

export const patchRequest = (apiRoute, data, contentType, customHeaders) =>
  platformAwareRequest('PATCH', apiRoute, data, contentType, customHeaders);

export const deleteRequest = (apiRoute, data, contentType, customHeaders) =>
  platformAwareRequest('DELETE', apiRoute, data, contentType, customHeaders);

// 🔐 API methods with Bearer token instead of x-api-key
export const postWithBearer = (
  apiRoute = '',
  data = null,
  token = '',
  contentType = 'application/json',
  customHeaders = {},
) => {
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
    'Content-Type': contentType,
    ...customHeaders,
  };

  return platformAwareRequest('POST', apiRoute, data, contentType, headers);
};

export const postIOSWithBearer = (
  apiRoute = '',
  data = null,
  contentType = 'application/json',
  customHeaders = {},
) => {
  const apiKey = getKey();
  let config = {
    method: 'post',
    url: `${BASE_URL}${apiRoute}`,
    headers: {
      Accept: 'application/json',
      'Content-Type': contentType,
      Authorization: `Bearer ${apiKey}`,
    },
    data: data || '',
  };
  return axios.request(config);
};

export const putWithBearer = (
  apiRoute = '',
  data = null,
  token = '',
  contentType = 'application/json',
  customHeaders = {},
) => {
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': contentType,
    ...customHeaders,
  };

  return platformAwareRequest('PUT', apiRoute, data, contentType, headers);
};

export const putIOSWithBearer = (
  apiRoute = '',
  data = null,
  token = '',
  contentType = 'application/json',
  customHeaders = {},
) => {
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': contentType,
    ...customHeaders,
  };

  return platformAwareRequest('PUT', apiRoute, data, contentType, headers);
};

export const getWithBearer = (
  apiRoute = '',
  data = null,
  token = '',
  contentType = 'application/json',
  customHeaders = {},
) => {
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': contentType,
    ...customHeaders,
  };

  return platformAwareRequest('GET', apiRoute, data, contentType, headers);
};

export const deleteWithBearer = (
  apiRoute = '',
  token = '',
  contentType = 'application/json',
  customHeaders = {},
) => {
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': contentType,
    ...customHeaders,
  };

  return platformAwareRequest('DELETE', apiRoute, null, contentType, headers);
};
