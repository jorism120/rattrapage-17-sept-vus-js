// stores/concertsStore.js

import { defineStore } from 'pinia'
import { ref, reactive, computed } from 'vue'
import axios from 'axios'

/**
 * Regroupe l'ensemble des méthodes d'action CRUD, c'est une sorte de mirroir des méthodes de l'API
 * Permet d'effectuer des verification avant la persistance des données
 */
export const useConcertsStore = defineStore('concerts', () => {
  const concerts = ref([])
  const concert = ref(null)
  const form = reactive({
    id: null,
    nom: '',
    date: '',
    lieu: '',
    style: '',
    prix: 0,
    description: '',
    capacite: 0,
    statut: 'planifie',
    artistesIds: []
  })

  const artistesInput = ref('')             // string liée au champ input
  const isEditMode = computed(() => !!form.id)

  /**
   * Charge tout les concerts dispo.
   * @returns {Promise<void>}
   */
  const getAllConcerts = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/concerts`)
      concerts.value = response.data
    } catch (error) {
      console.error('Erreur lors de la récupération des concerts :', error)
    }
  }

  /**
   * Charge les données d'un concert pour près remplir le formulaire
   * @param id
   * @returns {Promise<void>}
   */
  const loadConcert = async (id) => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/concerts/${id}`)
      Object.assign(form, response.data)
      artistesInput.value = form.artistesIds.join(', ')
    } catch (error) {
      console.error('Erreur chargement concert:', error)
    }
  }

  const resetForm = () => {
    Object.assign(form, {
      id: null,
      nom: '',
      date: '',
      lieu: '',
      style: '',
      prix: 0,
      description: '',
      capacite: 0,
      statut: 'planifie',
      artistesIds: []
    })
    artistesInput.value = ''
  }

  /**
   * CRéer un concert
   * @returns {Promise<void>}
   */
  const submitConcert = async () => {
    form.artistesIds = artistesInput.value
      .split(',')
      .map(id => parseInt(id.trim()))
      .filter(id => !isNaN(id))

    try {
      if (isEditMode.value) {
        await axios.patch(`${import.meta.env.VITE_API_URL}/concerts/${form.id}`, form)
        alert('Concert mis à jour avec succès !')
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/concerts`, form)
        alert('Concert ajouté avec succès !')
      }
      //Rechargement des données
      await getAllConcerts()
    } catch (error) {
      console.error('Erreur sauvegarde concert :', error)
      alert('Une erreur est survenue.')
    }
  }

  /**
   * Supprime un concert
   * @param id
   * @returns {Promise<void>}
   */
  const deleteConcert = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/concerts/${id}`)
      // Recherche dans la liste m'id correspondant
      concerts.value = concerts.value.filter(c => c.id !== id)
      alert(`Concert n°${id} supprimé avec succès.`)
    } catch (error) {
      console.error(`Erreur lors de la suppression du concert ${id} :`, error)
      alert('Impossible de supprimer ce concert.')
    }
  }

  return {
    concerts,
    concert,
    form,
    artistesInput,
    isEditMode,

    getAllConcerts,
    loadConcert,
    submitConcert,
    resetForm,
    deleteConcert
  }
})
