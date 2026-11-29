// A reduced copy of n8n's rest-api-client utils: every REST call goes through request(), an
// axios request to context.baseUrl + endpoint.
import axios, { type AxiosRequestConfig, type Method } from 'axios';

export interface IRestApiContext {
  baseUrl: string;
  pushRef: string;
}

export async function request(config: {
  method: Method;
  baseURL: string;
  endpoint: string;
  headers?: Record<string, string>;
  data?: unknown;
}) {
  const { method, baseURL, endpoint, headers, data } = config;
  const options: AxiosRequestConfig = {
    method,
    url: endpoint,
    baseURL,
    headers: headers ?? {},
  };
  if (['POST', 'PATCH', 'PUT'].includes(method)) {
    options.data = data;
  } else if (data) {
    options.params = data;
  }
  const response = await axios.request(options);
  return response.data;
}

export async function makeRestApiRequest<T>(
  context: IRestApiContext,
  method: Method,
  endpoint: string,
  data?: unknown,
) {
  const response = await request({
    method,
    baseURL: context.baseUrl,
    endpoint,
    headers: { 'push-ref': context.pushRef },
    data,
  });
  // All cli rest api endpoints return data wrapped in `data` key
  return response.data as T;
}
