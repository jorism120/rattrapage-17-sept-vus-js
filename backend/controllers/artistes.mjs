import fs from 'fs'
import { v4 as uuidv4 } from 'uuid'

const getItems = async (req, res) => {
  try {
    const data = await fs.promises.readFile('./db/artistes.json', 'utf8')
    const list = JSON.parse(data)
    res.json(list)
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: true, message:'Erreur lors du chargement de la base de données' })
  }
}

const getItem = async (req, res) => {
    try {
        const data = await fs.promises.readFile('./db/arttistes.json', 'utf8')
        const list = JSON.parse(data)

        const item = list.find(item => item.id === req.params.id) // comparaison stricte

        if (!item) {
            return res.status(404).json({ error: true, message: 'Artiste non trouvé' })
        }

        res.json(item)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: true, message: 'Erreur lors de la lecture du fichier' })
    }
}

const patchArtiste = async (req, res) => {
    try {
        const data = await fs.promises.readFile('./db/artistes.json', 'utf8')
        const list = JSON.parse(data)

        console.log(list)

        const index = list.findIndex(item => item.id === Number(req.params.id))
        if (index === -1) {
            return res.status(404).json({ error: true, message: 'Artiste non trouvé' })
        }

        const existingArtiste = list[index]

        const updatedArtiste = {
            ...existingArtiste,
            ...req.body
        }

        if (!updatedArtiste.nom || updatedArtiste.nom.trim().length < 3) {
            return res.status(400).json({ error: true, message: 'Nom incorrect ou manquant' })
        }

        if (!updatedArtiste.genre || updatedArtiste.genre.trim().length < 3) {
            return res.status(400).json({ error: true, message: 'Genre incorrect ou manquant' })
        }

        if (
            updatedArtiste.membres !== undefined &&
            (!Number.isInteger(updatedArtiste.membres) || updatedArtiste.membres < 1)
        ) {
            return res.status(400).json({ error: true, message: 'Nombre de membres invalide' })
        }

        if (
            updatedArtiste.albumsCount !== undefined &&
            (!Number.isInteger(updatedArtiste.albumsCount) || updatedArtiste.albumsCount < 0)
        ) {
            return res.status(400).json({ error: true, message: "Nombre d'albums invalide" })
        }

        if (!updatedArtiste.siteWeb || typeof updatedArtiste.siteWeb !== 'string') {
            return res.status(400).json({ error: true, message: "URL du site web invalide" })
        }

        list[index] = updatedArtiste

        await fs.promises.writeFile('./db/artistes.json', JSON.stringify(list, null, 2))
        res.json(updatedArtiste)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: true, message: "Erreur lors de la mise à jour de l'artiste" })
    }
}


const postArtiste = async (req, res) => {
    try {
        const data = await fs.promises.readFile('./db/artistes.json', 'utf8')
        const list = JSON.parse(data)

        console.log("--" + data)

        const artisteToSave = {
            ...req.body,
            id: uuidv4()
        }

        if (!artisteToSave.nom || artisteToSave.nom.trim().length < 3) {
            return res.status(400).json({ error: true, message: 'Nom incorrect ou manquant' })
        }

        if (!artisteToSave.genre || artisteToSave.genre.trim().length < 3) {
            return res.status(400).json({ error: true, message: 'Genre incorrect ou manquant' })
        }

        if (artisteToSave.membres !== undefined && (!Number.isInteger(artisteToSave.membres) || artisteToSave.membres < 1)) {
            return res.status(400).json({ error: true, message: 'Nombre de membres invalide' })
        }

        if (artisteToSave.albumsCount !== undefined && (!Number.isInteger(artisteToSave.albumsCount) || artisteToSave.albumsCount < 0)) {
            return res.status(400).json({ error: true, message: "Nombre d'albums invalide" })
        }

        if (artisteToSave.siteWeb == null || artisteToSave.siteWeb == "") {
            return res.status(400).json({ error: true, message: "URL du site web invalide" })
        }

        list.push(artisteToSave)
        await fs.promises.writeFile('./db/artistes.json', JSON.stringify(list, null, 2))

        res.status(201).json(artisteToSave)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: true, message: "Erreur serveur lors de l'ajout de l'artiste" })
    }
}


const deleteArtiste = async (req, res) => {
    try {
        const data = await fs.promises.readFile('./db/artistes.json', 'utf8')
        const list = JSON.parse(data)

        const id = req.params.id;
        const itemToDelete = list.find(item => item.id === parseInt(req.params.id))

        if (!itemToDelete) {
            return res.status(404).json({ error: true, message: 'Artiste introuvable' })
        }

        const listToSave = list.filter(item => item.id !== id)

        await fs.promises.writeFile('./db/artistes.json', JSON.stringify(listToSave, null, 2))

        res.json({ error: false, message: 'Artiste supprimé !' })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: true, message: 'Erreur lors de la suppression' })
    }
}

export { getItems, getItem, patchArtiste, postArtiste, deleteArtiste }