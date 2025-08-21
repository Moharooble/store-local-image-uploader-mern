import express from 'express'
import { getAll, register, upload } from '../controller/registerController.js'

const router = express.Router()



// router.post('/upload', upload.single("photo"), register)
router.post('/upload', upload.single("photo"), register)
router.get('/getAll', getAll)


export  default router