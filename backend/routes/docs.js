const express = require('express');
const router = express.Router();
const { searchContainerByNumber, searchClientDocuments, searchByInvoice, searchByPO, searchByDraftBL } = require('../controllers/docsController');

router.get('/container', searchContainerByNumber);
router.get('/client', searchClientDocuments);
router.get('/invoice', searchByInvoice);
router.get('/po', searchByPO);
router.get('/draftbl', searchByDraftBL);

module.exports = router;
