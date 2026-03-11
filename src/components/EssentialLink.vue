<template>
  <q-item
    ref="item"
    clickable
    class="sidebar-link"
    :to="props.link"
    @mouseenter="hoverIn"
    @mouseleave="hoverOut"
    :active="isActive"
  >
    <q-item-section v-if="props.icon" avatar>
      <q-icon :name="props.icon" />
    </q-item-section>

    <q-item-section>
      <q-item-label>{{ props.title }}</q-item-label>
      <q-item-label caption>{{ props.caption }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'

const item = ref(null)
const props = defineProps({
  title: { type: String, required: true },
  caption: { type: String, default: '' },
  link: { type: String, default: '#' },
  icon: { type: String, default: '' },
})

const route = useRoute()

// Active route highlight
const isActive = computed(() => route.path === props.link)

// Hover animation
function hoverIn() {
  if (item.value && item.value.$el) {
    const el = item.value.$el
    gsap.to(el, { backgroundColor: '#2ecc71', duration: 0.3 })
    gsap.to(el.querySelectorAll('.q-item__label'), { color: '#fff', duration: 0.3 })
    gsap.to(el.querySelectorAll('.q-icon'), { color: '#fff', scale: 1.2, duration: 0.3 })
  }
}

function hoverOut() {
  if (item.value && item.value.$el) {
    const el = item.value.$el
    gsap.to(el, { backgroundColor: isActive.value ? '#16a085' : 'transparent', duration: 0.3 })
    gsap.to(el.querySelectorAll('.q-item__label'), {
      color: isActive.value ? '#fff' : '#000',
      duration: 0.3,
    })
    gsap.to(el.querySelectorAll('.q-icon'), {
      color: isActive.value ? '#fff' : '#000',
      scale: 1,
      duration: 0.3,
    })
  }
}
</script>

<style scoped>
.sidebar-link {
  transition: background 0.3s ease;
}

/* Smooth text & icon transition */
.sidebar-link .q-item__label,
.sidebar-link .q-icon {
  transition:
    color 0.3s ease,
    transform 0.3s ease;
}

/* Active route default color */
.sidebar-link.q-item--active {
  background-color: #16a085;
}

.sidebar-link.q-item--active .q-item__label,
.sidebar-link.q-item--active .q-icon {
  color: #fff;
}
</style>
