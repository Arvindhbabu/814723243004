const express = require('express');
const router = express.Router();

const controller = require('./controller');

router.get('/notify', controller.notify);

module.exports = router;