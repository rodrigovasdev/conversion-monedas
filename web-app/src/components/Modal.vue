<script setup lang="ts">
import Button from './Button.vue'
import type { ModalProps } from '../types'

defineProps<ModalProps>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <div class="modal">
      <h2>{{ title }}</h2>
      <p>{{ message }}</p>
      <Button label="Aceptar" @click="emit('close')" />
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.modal {
  background: white;
  border-radius: 8px;
  padding: 24px;
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
}

h2 {
  margin: 0;
  font-size: 1.1rem;
}

p {
  margin: 0;
  font-size: 0.9rem;
  color: #444;
}

.modal :deep(button) {
  align-self: center;
  width: auto;
}
</style>
