<template>
  <q-card flat bordered>
    <!-- Table Header -->
    <q-card-section class="row items-center justify-between">
      <div class="text-h6">Users</div>

      <!-- Search -->
      <q-input
        dense
        outlined
        v-model="search"
        placeholder="Search user..."
        style="width: 250px"
        debounce="300"
      >
        <template v-slot:append>
          <q-icon name="search" />
        </template>
      </q-input>
    </q-card-section>

    <!-- Table -->
    <q-table :rows="filteredUsers" :columns="columns" row-key="id" flat :pagination="pagination">
      <!-- Avatar + Name -->
      <template v-slot:body-cell-name="props">
        <q-td>
          <div class="row items-center q-gutter-sm">
            <q-avatar size="32px">
              <img :src="props.row.avatar || defaultAvatar" />
            </q-avatar>

            <span>{{ props.row.name }}</span>
          </div>
        </q-td>
      </template>

      <!-- Role Badge -->
      <template v-slot:body-cell-role="props">
        <q-td>
          <q-badge :color="props.row.role === 'admin' ? 'purple' : 'blue'" outline>
            {{ props.row.role }}
          </q-badge>
        </q-td>
      </template>

      <!-- Status Badge -->
      <template v-slot:body-cell-status="props">
        <q-td>
          <q-badge :color="props.row.status === 'active' ? 'positive' : 'grey'">
            {{ props.row.status }}
          </q-badge>
        </q-td>
      </template>

      <!-- Actions -->
      <template v-slot:body-cell-actions="props">
        <q-td align="center">
          <div class="row justify-center q-gutter-xs">
            <q-btn round dense flat icon="edit" color="primary" @click="editUser(props.row)">
              <q-tooltip>Edit User</q-tooltip>
            </q-btn>

            <q-btn
              round
              dense
              flat
              icon="delete"
              color="negative"
              @click="deleteUser(props.row.id)"
            >
              <q-tooltip>Delete User</q-tooltip>
            </q-btn>
          </div>
        </q-td>
      </template>
    </q-table>
  </q-card>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  users: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['edit', 'delete'])

const search = ref('')

const defaultAvatar = 'https://cdn.quasar.dev/img/avatar.png'

const pagination = {
  rowsPerPage: 5,
}

const columns = [
  {
    name: 'name',
    label: 'User',
    field: (row) => row.name,
    sortable: true,
  },
  {
    name: 'email',
    label: 'Email',
    field: (row) => row.email,
    sortable: true,
  },
  {
    name: 'role',
    label: 'Role',
    field: (row) => row.role,
  },
  {
    name: 'status',
    label: 'Status',
    field: (row) => row.status,
  },
  {
    name: 'actions',
    label: 'Actions',
    field: 'actions',
    align: 'center',
    style: 'width:120px',
  },
]

const filteredUsers = computed(() => {
  if (!search.value) return props.users

  return props.users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.value.toLowerCase()) ||
      user.email.toLowerCase().includes(search.value.toLowerCase()),
  )
})

function editUser(user) {
  emit('edit', user)
}

function deleteUser(id) {
  emit('delete', id)
}
</script>

<style scoped>
.q-table tbody tr:hover {
  background: #f5f7fa;
}
</style>
