<template>
  <q-page class="q-pa-md">
    <UserTable :users="users" @edit="editUser" @delete="deleteUser" />
  </q-page>
</template>

<script setup>
import UserTable from 'components/UserTable.vue'
import { ref } from 'vue'

const users = ref([
  { id: 1, name: 'Rahim', email: 'rahim@example.com', role: 'Admin' },
  { id: 2, name: 'Karim', email: 'karim@example.com', role: 'User' },
])

function editUser(user) {
  console.log('Edit', user)
}

function deleteUser(id) {
  console.log('Delete user', id)
}
</script>
