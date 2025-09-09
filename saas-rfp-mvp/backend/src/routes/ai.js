const express = require('express');
const router = express.Router();
// This route is a small helper to test OpenAI directly from backend (optional).
router.get('/ping', (req,res)=> res.json({ok:true, time: Date.now()}));
module.exports = router;
