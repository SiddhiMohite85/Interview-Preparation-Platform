const express = require("express");
const router = express.Router();
const GDTopic = require("../models/GDTopic");

router.get("/", async (req,res)=>{
  const topics = await GDTopic.find();
  res.json(topics);
});

module.exports = router;