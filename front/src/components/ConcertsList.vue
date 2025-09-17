<template>
  <div>
    <div class="mb-3">
      <label for="styleFilter">Filtrer par style :</label>
      <select id="styleFilter" v-model="selectedStyle" class="form-control">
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

<!--    Affiche la liste seulement si des élèments sont trouvés, sinon affichage du message-->
    <!--        Parcours des éléments contenus dans le JSON et affiche une carte par élément-->
    <div v-if="filteredEvenements.length">
      <div
        v-for="evenement in filteredEvenements"
        :key="evenement.id"
        class="evenement-card"
      >
        <h3>🎤 {{ evenement.nom }}</h3>
        <p>Date : {{ new Date(evenement.date).toLocaleString() }}</p>
        <p>Lieu : {{ evenement.lieu }}</p>
        <p>Style : {{ evenement.style }}</p>
        <p>Prix : {{ evenement.prix.toFixed(2) }} €</p>
        <p>Description : {{ evenement.description }}</p>
        <p>Capacité : {{ evenement.capacite }} places</p>
        <button @click="$emit('edit', evenement.id)" class="btn btn-primary" style="margin-right: 0.5rem;">
          Modifier
        </button>
        <button @click="$emit('delete', evenement.id)" class="btn btn-danger">
          Supprimer
        </button>
      </div>
    </div>
    <div v-else>
      <p>Aucun événement trouvé.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  evenements: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete'])

const selectedStyle = ref('')

const filteredEvenements = computed(() => {
  if (!selectedStyle.value) {
    return props.evenements
  }
  return props.evenements.filter(e => e.style === selectedStyle.value)
})
</script>

<style scoped>
.evenement-card {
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
