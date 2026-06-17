const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');
const validate = require('../middleware/validate');
const { itemSchema } = require('../validators/itemValidator');

router.get('/', itemController.getItems);
router.post('/', validate(itemSchema), itemController.createItem);

module.exports = router;
