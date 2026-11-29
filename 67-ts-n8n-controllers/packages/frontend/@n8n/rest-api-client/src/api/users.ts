import { makeRestApiRequest, type IRestApiContext } from '../utils';

export async function loginCurrentUser(context: IRestApiContext) {
  return await makeRestApiRequest<{ email: string } | null>(context, 'GET', '/login');
}

export async function login(context: IRestApiContext, params: { emailOrLdapLoginId: string; password: string }) {
  return await makeRestApiRequest<{ email: string }>(context, 'POST', '/login', params);
}

export async function logout(context: IRestApiContext) {
  await makeRestApiRequest(context, 'POST', '/logout');
}
