import { usersApi } from '@n8n/rest-api-client';
import { defineStore } from 'pinia';
import { ref } from 'vue';
import * as invitationsApi from './invitation.api';
import { useRootStore } from './useRootStore';

export const useUsersStore = defineStore('users', () => {
  const rootStore = useRootStore();
  const currentUser = ref<{ email: string } | { id: string } | null>(null);

  const loginWithCreds = async (params: { emailOrLdapLoginId: string; password: string }) => {
    currentUser.value = await usersApi.login(rootStore.restApiContext, params);
  };

  const logout = async () => {
    await usersApi.logout(rootStore.restApiContext);
    currentUser.value = null;
  };

  const inviteUsers = async (emails: string[]) =>
    await invitationsApi.inviteUsers(
      rootStore.restApiContext,
      emails.map((email) => ({ email })),
    );

  const acceptInvitation = async (params: {
    inviteeId: string;
    firstName: string;
    lastName: string;
    password: string;
  }) => {
    const user = await invitationsApi.acceptInvitation(rootStore.restApiContext, params);
    if (user) currentUser.value = user;
  };

  return { currentUser, loginWithCreds, logout, inviteUsers, acceptInvitation };
});
