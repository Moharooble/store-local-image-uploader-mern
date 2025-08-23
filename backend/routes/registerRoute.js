import express from 'express'
import { getAll, register} from '../controller/registerController.js'
import { upload } from '../middleware/upload.js'

const router = express.Router()



// router.post('/upload', upload.single("photo"), register)
router.post('/upload', upload.single("photo"), register)
router.get('/getAll', getAll)


export  default router