const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

router.get("/:topic", async (req,res)=>{
  const questions = await Question.find({topic:req.params.topic});
  res.json(questions);
});

module.exports = router;