const mongoose = require("mongoose");

const gdSchema = new mongoose.Schema({
  topic: String
});

module.exports = mongoose.model("GDTopic", gdSchema);