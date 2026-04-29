<script setup lang="ts">
import { ref } from 'vue'
import Modal from './Modal.vue'
import Button from './Button.vue'
import type { ModalState } from '../types'

const uf = ref('')
const clp = ref('')
const loading = ref(false)
const modal = ref<ModalState | null>(null)

const API_URL = 'http://localhost:3000/convert'

function showModal(title: string, message: string) {
  modal.value = { title, message }
}

async function convertir() {
    if (!uf.value && !clp.value){
        if (uf.value == '0' || clp.value == '0'){
            showModal('Valor inválido', 'El valor ingresado no puede ser cero. Por favor, ingrese un valor válido en UF o CLP para convertir.')
            return
        }
        showModal('Campo requerido', 'Por favor, ingrese un valor en UF o CLP para convertir.')
        return
    } 
    if (uf.value && clp.value){
        showModal('Demasiados valores', 'Por favor, ingrese solo un valor para convertir.')
        return
    } 
    loading.value = true
    try {
        const isUF = !!uf.value
        const body = {
        amount: parseFloat(isUF ? uf.value : clp.value),
        to: isUF ? 'CLP' : 'UF',
        }
        const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        })
        const data = await response.json()
        if (isUF) {
        clp.value = parseFloat(data.result).toFixed(0)
        } else {
        uf.value = parseFloat(data.result).toFixed(4)
        }
    } catch (error) {
        console.error('Error al llamar la API:', error)
        showModal('Error', 'Error al convertir. Por favor, inténtelo de nuevo.')
    } finally {
        loading.value = false
    }
}

function limpiarOtro(campo: 'uf' | 'clp') {
  if (campo === 'uf') clp.value = ''
  else uf.value = ''
}
</script>

<template>
    <div class="form-container">
        <h1>Conversión de valores UF a CLP</h1>
        <form>
        <div>
            <label for="uf">UF</label>
            <input id="uf" v-model="uf" type="number" placeholder="Ingrese valor en UF" @input="limpiarOtro('uf')" />
        </div>
        <div>
            <label for="clp">CLP</label>
            <input id="clp" v-model="clp" type="number" placeholder="Ingrese valor en CLP" @input="limpiarOtro('clp')" />
        </div>
        <Button :label="loading ? 'Convirtiendo...' : 'Convertir'" :disabled="loading" @click="convertir" />
        </form>
        <Modal
        v-if="modal"
        :title="modal.title"
        :message="modal.message"
        @close="modal = null"
        />
    </div>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 320px;
}

form div {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px;
  gap: 24px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background-color: white;
}

label {
  font-weight: 500;
}

input {
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 100%;
  box-sizing: border-box;
}

</style>
