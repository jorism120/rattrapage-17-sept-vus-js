<template>
  <div>
    <div class="mb-3">
      <label for="genreFilter">Filtrer par genre :</label>
      <select id="genreFilter" v-model="selectedGenre" class="form-control">
        <option value="">Tous</option>
        <option value="Rock">Rock</option>
        <option value="Jazz">Jazz</option>
        <option value="Electro">Electro</option>
        <option value="Pop">Pop</option>
        <option value="Classique">Classique</option>
        <option value="Rap">Rap</option>
        <option value="Reggae">Reggae</option>
        <option value="Country">Country</option>
      </select>
    </div>

    <div v-if="filteredArtistes.length">
      <div
        v-for="artiste in filteredArtistes"
        :key="artiste.id"
        class="artiste-card"
      >
        <h3>🎤 {{ artiste.nom }}</h3>
        <p>Genre : {{ artiste.genre }}</p>
        <p>Origine : {{ artiste.origine }}</p>
        <p>Membres : {{ artiste.membres }}</p>
        <p>Albums : {{ artiste.albumsCount }}</p>
        <p>Biographie : {{ artiste.biographie }}</p>
        <p>
          Site web :
          <a :href="artiste.siteWeb" target="_blank" rel="noopener">{{ artiste.siteWeb }}</a>
        </p>
        <button @click="$emit('edit', artiste.id)" class="btn btn-primary" style="margin-right: 0.5rem;">
          Modifier
        </button>
        <button @click="$emit('delete', artiste.id)" class="btn btn-danger">
          Supprimer
        </button>
      </div>
    </div>
    <div v-else>
      <p>Aucun artiste trouvé.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  artistes: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete'])

const selectedGenre = ref('')

const filteredArtistes = computed(() => {
  if (!selectedGenre.value) {
    return props.artistes
  }
  return props.artistes.filter(a => a.genre === selectedGenre.value)
})
</script>

<style scoped>
.artiste-card {
  border: 1px solid #ddd;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 5px;
  background: #f9f9f9;
}

.btn {
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: white;
}

.btn-primary {
  background-color: #0d6efd;
}

.btn-primary:hover {
  background-color: #0b5ed7;
}

.btn-danger {
  background-color: #dc3545;
}

.btn-danger:hover {
  background-color: #c82333;
}
</style>
