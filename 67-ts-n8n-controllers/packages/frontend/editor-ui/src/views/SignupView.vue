<script setup lang="ts">
import { ref } from 'vue';
import { useUsersStore } from '@n8n/stores/src/users.store';

const usersStore = useUsersStore();
const firstName = ref('');
const lastName = ref('');
const password = ref('');
const inviteeId = ref(new URLSearchParams(location.search).get('inviteeId') ?? '');

async function onSubmit() {
  await usersStore.acceptInvitation({
    inviteeId: inviteeId.value,
    firstName: firstName.value,
    lastName: lastName.value,
    password: password.value,
  });
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <input v-model="firstName" />
    <input v-model="lastName" />
    <input v-model="password" type="password" />
    <button type="submit">Create account</button>
  </form>
</template>
