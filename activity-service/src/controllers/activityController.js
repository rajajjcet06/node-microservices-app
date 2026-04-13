const Activity=require("../models/Activity");
exports.logActivity=async(req,res)=>{res.json(await Activity.create(req.body));};
exports.getActivities=async(req,res)=>{res.json(await Activity.find());};