import {BASE_URL} from './ApiRoutes';
import axios from 'axios';
import {store} from '../Redux/store';

const getKey = () => {
  return store?.getState()?.userData?.apiKey ?? '';
};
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
    //...(token && {Authorization: `Bearer ${token}`}),
    ...(apiKey && { 'x-api-key': apiKey }),
    ...customHeaders,
  };

  const config = {
    method,
    url,
    headers,
    data,
  };
  console.log(JSON.stringify(config), 'giyaaaaasssssss');
  return new Promise((resolve, reject) => {
    axios
      .request(config)
      .then(response => resolve(response))
      .catch(error => reject(error));
  });
};

// Specific methods for ease of use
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
