<template>
  <q-table :rows="products" :columns="columns" row-key="id" flat bordered>
    <template v-slot:body-cell-actions="props">
      <q-btn dense flat round icon="edit" color="primary" @click="$emit('edit', props.row)" />

      <q-btn
        dense
        flat
        round
        icon="delete"
        color="negative"
        @click="$emit('delete', props.row.id)"
      />
    </template>
  </q-table>
</template>

<script setup>
defineProps({
  products: Array,
})

const columns = [
  {
    name: 'name',
    label: 'Product',
    field: (row) => row.name,
  },

  {
    name: 'price',
    label: 'Price',
    field: (row) => `$${row.price}`,
  },

  {
    name: 'stock',
    label: 'Stock',
    field: (row) => row.stock,
  },

  {
    name: 'category',
    label: 'Category',
    field: (row) => row.category,
  },

  {
    name: 'actions',
    label: 'Actions',
    field: 'actions',
  },
]
</script>
