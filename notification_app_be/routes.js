const express = require('express');
const router = express.Router();

const { notify } = require('./controller');

router.get('/notify', notify);

module.exports = router;