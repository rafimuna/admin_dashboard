<template>
  <q-card class="product-card q-mb-md">
    <q-img :src="product.image" :alt="product.name" ratio="16/9" />
    <q-card-section>
      <div class="text-subtitle1">{{ product.name }}</div>
      <div class="text-caption q-mt-xs">Price: ${{ product.price }}</div>
      <div class="text-caption">Stock: {{ product.stock }}</div>
    </q-card-section>
    <q-card-actions align="right">
      <q-btn dense flat color="primary" icon="edit" @click="$emit('edit', product)" />
      <q-btn dense flat color="negative" icon="delete" @click="$emit('delete', product.id)" />
    </q-card-actions>
  </q-card>
</template>

<script setup>
defineProps({
  product: { type: Object, required: true },
})
</script>
