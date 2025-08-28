const express = require('express')
const {GNShortId,GetAnalytics} = require("../controllers/url")
const router = express.Router();

router.post("/", GNShortId)


router.get('/analytics/:shortId', GetAnalytics)

module.exports=router;

