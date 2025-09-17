import fs from 'fs'
import { v4 as uuidv4 } from 'uuid'

const getItems = async (req, res) => {
  try {
      // Chargement données BDD locale
    const data = await fs.promises.readFile('./db/concerts.json', 'utf8')
    const list = JSON.parse(data)
    res.json(list)
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: true, message:'Erreur lors du chargement de la base de données' })
  }
}

const getItem = async (req, res) => {
    try {
        // Chargement BDD
        const data = await fs.promises.readFile('./db/concerts.json', 'utf8')
        const list = JSON.parse(data)

        const item = list.find(item => item.id === req.params.id)

        if (!item) {
            return res.status(404).json({ error: true, message: 'Concert non trouvé' })
        }

        res.json(item)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: true, message: 'Erreur lors de la lecture du fichier' })
    }
}

const patchItem = async (req, res) => {
    try {
        const data = await fs.promises.readFile('./db/concerts.json', 'utf8')
        const list = JSON.parse(data)

        const itemToEdit = list.find(item => item.id === req.params.id)
        if (!itemToEdit) {
            return res.status(404).json({ error: true, message: 'Concert non trouvé' })
        }

        const updatedItem = {
            ...itemToEdit,
            ...req.body
        }

        if (!updatedItem.nom || updatedItem.nom.trim().length < 3) {
            return res.status(400).json({ error: true, message: 'Nom incorrect ou manquant' })
        }

        if (!updatedItem.date || updatedItem.date.trim().length < 3) {
            return res.status(400).json({ error: true, message: 'Date incorrecte ou manquante' })
        }

        if (!updatedItem.lieu || updatedItem.lieu.trim().length < 3) {
            return res.status(400).json({ error: true, message: 'Lieu incorrect ou manquant' })
        }

        if (typeof updatedItem.prix !== 'number' || updatedItem.prix < 0) {
            return res.status(400).json({ error: true, message: 'Prix invalide' })
        }

        if (!updatedItem.description || updatedItem.description.trim().length < 5) {
            return res.status(400).json({ error: true, message: 'Description trop courte' })
        }

        if (!Array.isArray(updatedItem.artistesIds)) {
            return res.status(400).json({ error: true, message: 'artistesIds doit être un tableau' })
        }

        if (typeof updatedItem.capacite !== 'number' || updatedItem.capacite <= 0) {
            return res.status(400).json({ error: true, message: 'Capacité invalide' })
        }

        if (!updatedItem.statut || typeof updatedItem.statut !== 'string') {
            return res.status(400).json({ error: true, message: 'Statut requis' })
        }

        const listToSave = list.map(item =>
            item.id === req.params.id ? updatedItem : item
        )

        await fs.promises.writeFile('./db/concerts.json', JSON.stringify(listToSave, null, 2))

        res.json(updatedItem)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: true, message: "Erreur lors de la mise à jour du concert" })
    }
}

const postItem = async (req, res) => {
    try {
        const data = await fs.promises.readFile('./db/concerts.json', 'utf8')
        const list = JSON.parse(data)

        const itemToSave = {
            ...req.body,
            id: uuidv4() // génération automatique ID
        }

        // Validations des données
        if (!itemToSave.nom || itemToSave.nom.trim().length < 3) {
            return res.status(400).json({ error: true, message: 'Nom incorrect ou manquant' })
        }

        if (!itemToSave.date || itemToSave.date.trim().length < 3) {
            return res.status(400).json({ error: true, message: 'Date incorrecte ou manquante' })
        }

        if (!itemToSave.lieu || itemToSave.lieu.trim().length < 3) {
            return res.status(400).json({ error: true, message: 'Lieu incorrect ou manquant' })
        }

        if (typeof itemToSave.prix !== 'number' || itemToSave.prix < 0) {
            return res.status(400).json({ error: true, message: 'Prix invalide' })
        }

        if (!itemToSave.description || itemToSave.description.trim().length < 5) {
            return res.status(400).json({ error: true, message: 'Description trop courte' })
        }

        if (!Array.isArray(itemToSave.artistesIds)) {
            return res.status(400).json({ error: true, message: 'artistesIds doit être un tableau' })
        }

        if (typeof itemToSave.capacite !== 'number' || itemToSave.capacite <= 0) {
            return res.status(400).json({ error: true, message: 'Capacité invalide' })
        }

        if (!itemToSave.statut) {
            return res.status(400).json({ error: true, message: "Statut requis" })
        }

        list.push(itemToSave)

        await fs.promises.writeFile('./db/concerts.json', JSON.stringify(list, null, 2)) // format lisible
        res.json(itemToSave)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: true, message: "Erreur serveur lors de l'ajout du concert" })
    }
}

/**
 * Supprime une donnée
 * @param req
 * @param res
 * @returns {Promise<void>}
 */
const deleteItem = async (req, res) => {
  try {
    const data = await fs.promises.readFile('./db/concerts.json', 'utf8')
    const list = JSON.parse(data)
    const itemToDelete = list.find(item => item.id == req.params.id)
    if (!itemToDelete) {
      res.status(404).json({ error: true, message:'Concert introuvable' })
      return
    }

    const listToSave = list.filter(item => item.id != req.params.id)

    await fs.promises.writeFile('./db/concerts.json', JSON.stringify(listToSave))

    res.json({ error: false, message: 'Concert supprimé !' })
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: true, message:'Erreur lores de la suppression' })
  }
}

export { getItems, getItem, patchItem, postItem, deleteItem }