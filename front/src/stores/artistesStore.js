// stores/artistesStore.js

import { defineStore } from 'pinia'
import { ref, reactive, computed } from 'vue'
import axios from 'axios'

/**
 * Regroupe l'ensemble des méthodes d'action CRUD, c'est une sorte de mirroir des méthodes de l'API
 * Permet d'effectuer des verification avant la persistance des données
 */
export const useArtistesStore = defineStore('artistes', () => {
  const artistes = ref([])
  const artiste = ref(null)
  const form = reactive({
    id: null,
    nom: '',
    genre: '',
    biographie: '',
    origine: '',
    membres: 1,
    albumsCount: 0,
    siteWeb: '',
    image: ''
  })

  const isEditMode = computed(() => !!form.id)

  const getAllArtistes = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/artistes`)
      artistes.value = response.data
    } catch (error) {
      console.error('Erreur lors de la récupération des artistes :', error)
    }
  }

  const loadArtiste = async (id) => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/artistes/${id}`)
      Object.assign(form, response.data)
      artiste.value = response.data  // optionnel mais pratique
    } catch (error) {
      console.error('Erreur chargement artiste:', error)
    }
  }

  const resetForm = () => {
    Object.assign(form, {
      id: null,
      nom: '',
      genre: '',
      biographie: '',
      origine: '',
      membres: 1,
      albumsCount: 0,
      siteWeb: '',
      image: ''
    })
  }

  const submitArtiste = async () => {
    try {
      if (isEditMode.value) {
        await axios.patch(`${import.meta.env.VITE_API_URL}/artistes/${form.id}`, form)
        alert('Artiste mis à jour avec succès !')
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/artistes`, form)
        alert('Artiste ajouté avec succès !')
      }
      await getAllArtistes() // Refresh
    } catch (error) {
      console.error('Erreur sauvegarde artiste :', error)
      alert('Une erreur est survenue.')
    }
  }

  const deleteArtiste = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/artistes/${id}`)
      artistes.value = artistes.value.filter(a => a.id !== id)
      alert(`Artiste n°${id} supprimé avec succès.`)
    } catch (error) {
      console.error(`Erreur lors de la suppression de l'artiste ${id} :`, error)
      alert('Impossible de supprimer cet artiste.')
    }
  }

  return {
    artistes,
    artiste,
    form,
    isEditMode,

    getAllArtistes,
    loadArtiste,
    submitArtiste,
    resetForm,
    deleteArtiste
  }
})
