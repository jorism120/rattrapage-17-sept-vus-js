<template>
  <div>
    <h1>Formulaire d'édition d'un concert</h1>
    <FormConcert :initialData="factureToEdit" @submit="handleSubmit" />
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useConcertsStore } from '../stores/concertsStore.js'
import { ref, watch } from 'vue'
import FormConcert from '../components/FormConcert.vue'

const store = useConcertsStore()
const route = useRoute()
const router = useRouter()

const factureToEdit = ref({
  id: null,
  date: '',
  description: '',
  client: '',
  montant: 0,
  listePrestation: []
})

function handleSubmit(data) {
  if (factureToEdit.value.id) {
    store.updateElement(factureToEdit.value.id, data)
  } else {
    store.addElement({ id: Date.now(), ...data, liste: [] })
  }
  router.push('/route1')
}
</script>
