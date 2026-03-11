<template>
  <q-page class="q-pa-md">
    <!-- Page Header -->
    <div class="row items-center justify-between q-mb-lg">
      <div class="text-h5">Product Management</div>

      <q-btn color="primary" icon="add" label="Add Product" @click="openCreate" rounded push />
    </div>

    <!-- Search + Filter -->
    <div class="row q-mb-md items-center">
      <q-input
        v-model="search"
        dense
        outlined
        debounce="300"
        class="col-12 col-md-6"
        clearable
        rounded
        filled
        :prefix="`search`"
      />
      <q-select
        v-model="filterCategory"
        :options="categories"
        label="Category"
        class="col-12 col-md-3 q-ml-md"
        dense
        outlined
        clearable
      />
    </div>

    <!-- Products Grid -->
    <div class="row q-col-gutter-md">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <q-card class="product-card q-pa-sm">
          <q-card-section>
            <div class="text-h6">{{ product.name }}</div>
            <div class="text-subtitle2 text-grey">{{ product.category }}</div>
          </q-card-section>

          <q-card-section class="q-pt-none">
            <div class="text-subtitle1">$ {{ product.price }}</div>
            <div class="text-caption">
              Stock:
              <span :class="product.stock < 5 ? 'text-negative' : 'text-positive'">
                {{ product.stock }}
              </span>
            </div>
          </q-card-section>

          <q-card-actions align="right">
            <q-btn dense flat round icon="edit" color="primary" @click="openEdit(product)" />
            <q-btn
              dense
              flat
              round
              icon="delete"
              color="negative"
              @click="deleteProduct(product.id)"
            />
          </q-card-actions>
        </q-card>
      </div>
    </div>

    <!-- Add/Edit Product Dialog -->
    <q-dialog v-model="productDialog" persistent>
      <q-card style="min-width: 450px; max-width: 500px">
        <q-card-section class="text-h6">
          {{ editMode ? 'Edit Product' : 'Add Product' }}
        </q-card-section>

        <q-separator />

        <q-card-section>
          <q-form class="q-gutter-md">
            <q-input v-model="form.name" label="Product Name" outlined dense filled />

            <q-input
              v-model.number="form.price"
              label="Price"
              type="number"
              outlined
              dense
              filled
            />

            <q-input
              v-model.number="form.stock"
              label="Stock"
              type="number"
              outlined
              dense
              filled
            />

            <q-select
              v-model="form.category"
              :options="categories"
              label="Category"
              outlined
              dense
              filled
            />
          </q-form>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancel" v-close-popup />
          <q-btn color="primary" label="Save" @click="saveProduct" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'

const products = ref([
  { id: 1, name: 'Laptop', price: 1200, stock: 5, category: 'Electronics' },
  { id: 2, name: 'Phone', price: 800, stock: 10, category: 'Electronics' },
  { id: 3, name: 'T-shirt', price: 25, stock: 50, category: 'Fashion' },
  { id: 4, name: 'Sofa', price: 400, stock: 2, category: 'Home' },
])

const categories = ['Electronics', 'Fashion', 'Home']

const productDialog = ref(false)
const editMode = ref(false)
const form = ref({ id: null, name: '', price: 0, stock: 0, category: '' })

// Search & Filter
const search = ref('')
const filterCategory = ref('')

// Computed filtered products
const filteredProducts = computed(() => {
  return products.value.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.value.toLowerCase())
    const matchesCategory = filterCategory.value ? p.category === filterCategory.value : true
    return matchesSearch && matchesCategory
  })
})

function openCreate() {
  editMode.value = false
  form.value = { id: null, name: '', price: 0, stock: 0, category: '' }
  productDialog.value = true
}

function openEdit(product) {
  editMode.value = true
  form.value = { ...product }
  productDialog.value = true
}

function saveProduct() {
  if (editMode.value) {
    const index = products.value.findIndex((p) => p.id === form.value.id)
    products.value[index] = { ...form.value }
  } else {
    form.value.id = Date.now()
    products.value.push({ ...form.value })
  }
  productDialog.value = false
}

function deleteProduct(id) {
  products.value = products.value.filter((p) => p.id !== id)
}
</script>

<style scoped>
.product-card {
  transition: all 0.3s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
}
</style>
