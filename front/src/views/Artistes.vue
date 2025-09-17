<template>
  <div class="list-card">
    <h1>Liste des artistes</h1>
    <button @click="goToFormArtiste" style="margin-top: 1rem">Ajouter un artiste</button>

    <ArtistesList :artistes="artistes" @delete="handleDeleteArtiste" @edit="handleEditArtiste" />
  </div>
</template>

<script setup>
import { useArtistesStore } from '@/stores/artistesStore.js' // <-- nouveau store
import { storeToRefs } from 'pinia'
import { onBeforeMount } from 'vue'
import ArtistesList from '@/components/ArtistesList.vue'
import router from '@/router/index.js'

const artistesStore = useArtistesStore()

const goToFormArtiste = () => {
  router.push('/form-artiste')
}

const { artistes } = storeToRefs(artistesStore)
const { getAllArtistes } = artistesStore

onBeforeMount(async () => {
  await getAllArtistes()
  console.log('Artistes récupérés :', artistes.value)
})

const handleDeleteArtiste = async (id) => {
  const confirmDelete = confirm(`Confirmer la suppression de l'artiste n°${id} ?`)
  if (confirmDelete) {
    await artistesStore.deleteArtiste(id)
  }
}

const handleEditArtiste = (artisteId) => {
  router.push(`/artistes/modifier/${artisteId}`)
}
</script>

<style scoped>
.list-card {
  overflow-y: scroll;
}
</style>
