const express=require("express");
const app=express();
app.use(express.json());
app.use("/api/activity",require("./routes/activityRoutes"));
module.exports=app;