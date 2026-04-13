const router=require("express").Router();
const c=require("../controllers/activityController");
router.post("/",c.logActivity);
router.get("/",c.getActivities);
module.exports=router;