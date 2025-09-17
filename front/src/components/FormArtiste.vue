<script setup>
import { useArtistesStore } from '@/stores/artistesStore'
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const store = useArtistesStore()
const route = useRoute()
const router = useRouter()

onMounted(async () => {
  const id = route.params.id
  if (id) {
    await store.loadArtiste(id)
  } else {
    store.resetForm()
  }
})

const handleSubmit = async () => {
  await store.submitArtiste()
  router.push('/artistes')
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="artiste-form">
    <div class="mb-3">
      <label>Nom</label>
      <input v-model="store.form.nom" type="text" class="form-control" required minlength="3" />
    </div>

    <div class="mb-3">
      <label>Genre</label>
      <input v-model="store.form.genre" type="text" class="form-control" required minlength="3" />
    </div>

    <div class="mb-3">
      <label>Biographie</label>
      <textarea v-model="store.form.biographie" class="form-control"></textarea>
    </div>

    <div class="mb-3">
      <label>Origine</label>
      <input v-model="store.form.origine" type="text" class="form-control" />
    </div>

    <div class="mb-3">
      <label>Nombre de membres</label>
      <input v-model.number="store.form.membres" type="number" min="1" class="form-control" />
    </div>

    <div class="mb-3">
      <label>Nombre d'albums</label>
      <input v-model.number="store.form.albumsCount" type="number" min="0" class="form-control" />
    </div>

    <div class="mb-3">
      <label>Site Web</label>
      <input v-model="store.form.siteWeb" type="url" class="form-control" required />
    </div>

    <div class="mb-3">
      <label>Image (nom de fichier)</label>
      <input v-model="store.form.image" type="text" class="form-control" />
    </div>

    <button class="btn btn-success" type="submit">
      {{ store.isEditMode ? 'Mettre à jour' : 'Ajouter' }}
    </button>
  </form>
</template>
