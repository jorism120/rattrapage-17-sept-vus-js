import express from 'express'
const router = express.Router()
import * as ctrl from '../controllers/artistes.mjs'
router.get('/', (req, res) => ctrl.getItems(req, res) )
router.get('/:id', (req, res) => ctrl.getItem(req, res))
router.delete('/:id', (req, res) => ctrl.deleteArtiste(req, res))
router.patch('/:id', (req, res) => ctrl.patchArtiste(req, res))
router.post('/', (req, res) => ctrl.postArtiste(req, res))

export default router