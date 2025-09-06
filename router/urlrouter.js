const express = require("express")

const urlcontroller = require("../controller/urlcontroller")
const router = express.Router()

router.post('/create',urlcontroller.shortUrl)
router.get('/get',urlcontroller.getshortUrl)

module.exports = router

