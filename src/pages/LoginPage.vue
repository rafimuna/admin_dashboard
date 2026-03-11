<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-xl" style="width: 400px">
      <q-card-section class="text-h6">Admin Login</q-card-section>
      <q-card-section>
        <q-input filled label="Email" v-model="email" />
        <q-input filled label="Password" type="password" v-model="password" class="q-mt-md" />
      </q-card-section>
      <q-card-actions align="right">
        <q-btn label="Login" color="primary" @click="login" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')

function login() {
  console.log('Login with', email.value, password.value)
}
</script>
