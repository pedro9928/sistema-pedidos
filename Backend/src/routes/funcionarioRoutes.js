const router = require('express').Router()
const controllers = require('../controllers/funcionarioController')

router.get ('/', controllers.listar)
router.post ('/', controllers.criar)

module.exports = router 