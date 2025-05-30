import {BASE_URL} from './ApiRoutes';
import axios from 'axios';
import {store} from '../Redux/store';

// Get API Key from Redux
const getKey = () => {
  return store?.getState()?.userData?.apiKey ?? '';
};

// Core API request function
export const apiRequest = (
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

  return new Promise((resolve, reject) => {
    axios
      .request(config)
      .then(response => resolve(response))
      .catch(error => reject(error));
  });
};

// API methods with x-api-key (Default)
export const getRequest = (apiRoute, contentType, customHeaders) =>
  apiRequest('GET', apiRoute, null, contentType, customHeaders);

export const postRequest = (apiRoute, data, contentType, customHeaders) =>
  apiRequest('POST', apiRoute, data, contentType, customHeaders);

export const putRequest = (apiRoute, data, contentType, customHeaders) =>
  apiRequest('PUT', apiRoute, data, contentType, customHeaders);

export const patchRequest = (apiRoute, data, contentType, customHeaders) =>
  apiRequest('PATCH', apiRoute, data, contentType, customHeaders);

export const deleteRequest = (apiRoute, data, contentType, customHeaders) =>
  apiRequest('DELETE', apiRoute, data, contentType, customHeaders);

// 🔐 API method with Bearer token instead of x-api-key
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

  return apiRequest('POST', apiRoute, data, contentType, headers);
};

// 🔐 PUT API method with Bearer token instead of x-api-key
export const putWithBearer = (
  apiRoute = '',
  data = null,
  token = '',
  contentType = 'application/json',
  customHeaders = {},
) => {
  const headers = {
    Authorization: `Bearer ${token}`,
    ...customHeaders,
  };

  return apiRequest('PUT', apiRoute, data, contentType, headers);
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
    ...customHeaders,
  };

  return apiRequest('GET', apiRoute, data, contentType, headers);
};

export const deleteWithBearer = (
  apiRoute = '',
  token = '',
  contentType = 'application/json',
  customHeaders = {},
) => {
  const headers = {
    Authorization: `Bearer ${token}`,
    ...customHeaders,
  };

  return apiRequest('DELETE', apiRoute, null, contentType, headers);
};
