<script setup lang="ts">
import type { ButtonProps } from '../types'

defineProps<ButtonProps>()

defineEmits<{
  click: []
}>()
</script>

<template>
  <button type="button" :disabled="disabled" @click="$emit('click')">
    {{ label }}
  </button>
</template>

<style scoped>
button {
  padding: 8px 20px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button:hover:not(:disabled) {
  background-color: #369870;
}
</style>
