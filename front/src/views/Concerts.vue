<template>
  <div class="list-card">
    <h1>Liste des évènements à venir</h1>

    <ConcertsList
      :evenements="concerts"
      @delete="handleDeleteEvenement"
      @edit="handleEditEvenement"
    />
  </div>
</template>

<script setup>
import { useConcertsStore } from '@/stores/concertsStore.js'
import { storeToRefs } from 'pinia'
import { onBeforeMount } from 'vue'
import ConcertsList from '@/components/ConcertsList.vue'
import router from '@/router/index.js'
import axios from 'axios'


// Appel du store associé
const concertsStore = useConcertsStore()

const goToFormEvenement = () => {
  router.push('/form-concert')
}


const { concerts } = storeToRefs(concertsStore);
const { getAllConcerts } = concertsStore;

onBeforeMount(async () => {
  await getAllConcerts()
  console.log('Concerts récupérées :', concerts.value)
})


/**
 * Lance le processus de suppression
 * @param id
 * @returns {Promise<void>}
 */
const handleDeleteEvenement = async (id) => {
  const confirmDelete = confirm(`Confirmer la suppression du concert n°${id} ?`)
  if (confirmDelete) {
    await concertsStore.deleteConcert(id)
  }
}

/**
 * Affiche le formulaire de modification du concert en transmettant l'id
 * @param factureId
 */
const handleEditEvenement = (factureId) => {
  router.push(`/factures/modifier/${factureId}`)
}


</script>

<style scoped>
.list-card {
  overflow-y: scroll;
}
</style>
