const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Question = require("./models/Question");
const GDTopic = require("./models/GDTopic");
const Video = require("./models/Video");
const data = require("./data/sampleData");  // <- import from data.js

connectDB();

const seed = async () => {
  try {
    await Question.deleteMany({});
    await GDTopic.deleteMany({});
    await Video.deleteMany({});

    await Question.insertMany(data.questions);
    await GDTopic.insertMany(data.gdTopics);
    await Video.insertMany(data.videos);

    console.log("Database Seeded Successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();