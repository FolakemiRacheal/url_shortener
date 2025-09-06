const mongoose = require("mongoose")
const url = require('../model/url')

exports.shortUrl=async(req, res)=>{
    try {
       const {fullurl} = req.body
       const shortUrl = await url.create(req.body)
       if(shortUrl){
        return res.status(200).json({
            message:"shorturl created successful",
            shortUrl,
            fullurl
        })
       } 
    } catch (error) {
        return res.status(404).json({
            message:"error creating short url"
        })
    }
}

exports.getshortUrl= async(req, res)=>{
    try {
        const getshortUrl = await shortUrl.find({shortUrl:req.params.shortUrl})
        if (getshortUrl == null){
            return res.status(404).json({
                message:"url not found"
            })
        } 
        getshortUrl.clicks++
        getshortUrl.save()
    } catch (error) {
        return res.status(404).json({
                message:"url not found"
            })
    }
}