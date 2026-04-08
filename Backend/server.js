const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const questionRoutes = require("./routes/questionRoutes");
const gdRoutes = require("./routes/gdRoutes");
const videoRoutes = require("./routes/videoRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/questions", questionRoutes);
app.use("/gdtopics", gdRoutes);
app.use("/videos", videoRoutes);

app.get("/", (req,res)=>{
    res.send("BloomSkills MongoDB Backend Running");
});

app.listen(5000, ()=>{
    console.log("Server running on port 5000");
});