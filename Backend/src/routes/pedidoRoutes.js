const router = require('express').Router()
const controllers = require('../controllers/pedidoController')

router.get ('/', controllers.listar)
router.get ('/:id', controllers.buscar)
router.post ('/', controllers.criar)
router.put ('/:id', controllers.atualizar)
router.delete ('/:id', controllers.cancelar)

module.exports = router