import {BASE_URL} from './ApiRoutes';
import axios from 'axios';

export const postRequest = (apiRoute, data, headers) => {
  console.log('api url : ', `${BASE_URL}${apiRoute}`);
  let config = {
    method: 'post',
    url: `${BASE_URL}${apiRoute}`,
    headers: headers,
    data: data,
  };

  console.log(config, 'haaaaaaaaammmmma ');
  return new Promise((resolve, reject) => {
    axios.request(config).then(resolve).catch(reject);
  });
};