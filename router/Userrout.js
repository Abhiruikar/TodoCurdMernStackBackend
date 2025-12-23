const { create, getall, getOne, Update, Delete,  Deletedata } = require('../controller/Usercontroller')

const express = require('express')
const router = express.Router()

router.post('/create',create)
router.get('/getall',getall)
router.get('/getone/:id',getOne)
router.put('/Update/:id',Update)
router.delete('/delete/:id',Deletedata)

module.exports=router;