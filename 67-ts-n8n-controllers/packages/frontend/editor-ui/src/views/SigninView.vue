<script setup lang="ts">
import { ref } from 'vue';
import { useUsersStore } from '@n8n/stores/src/users.store';

const usersStore = useUsersStore();
const email = ref('');
const password = ref('');

async function onSubmit() {
  await usersStore.loginWithCreds({ emailOrLdapLoginId: email.value, password: password.value });
}

async function onLogout() {
  await usersStore.logout();
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <input v-model="email" />
    <input v-model="password" type="password" />
    <button type="submit">Sign in</button>
  </form>
  <button @click="onLogout">Sign out</button>
</template>
