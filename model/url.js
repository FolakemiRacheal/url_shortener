const mongoose = require("mongoose")
const shortid = require("shortid")

const urlSchema =new mongoose.Schema({
    fullurl:{
        type: String,
        required:true,
    },
    shorturl:{
        type:String,
        required:true,
        default:shortid.generate
    },
    Clickedtime:{
        type:Number,
        requred: true,
        default:0
    }
})
module.exports = mongoose.model('url', urlSchema)