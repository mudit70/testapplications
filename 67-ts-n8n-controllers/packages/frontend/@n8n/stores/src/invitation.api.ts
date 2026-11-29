import type { IRestApiContext } from '@n8n/rest-api-client';
import { makeRestApiRequest } from '@n8n/rest-api-client';

export async function inviteUsers(context: IRestApiContext, params: Array<{ email: string }>) {
  return await makeRestApiRequest<unknown[]>(context, 'POST', '/invitations', params);
}

export async function acceptInvitation(
  context: IRestApiContext,
  params: { inviteeId: string; firstName: string; lastName: string; password: string },
) {
  const { inviteeId, ...props } = params;
  return await makeRestApiRequest<{ id: string }>(
    context,
    'POST',
    `/invitations/${params.inviteeId}/accept`,
    props,
  );
}
