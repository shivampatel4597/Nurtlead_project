const mongoose = require('mongoose')
const Announcement_Model = require("../../models/announcementModel")


const create_announcement = async(req, res)=>{
    try{
const{title, type, description} = req.body

const announcement_created = await Announcement_Model.create({title, type, description})
return res.status()
    }
    catch(err){

    }
}

module.exports = create_announcement