const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const taskRoutes = require("./routes/Tasks.js");
const userRoutes = require("./routes/User.js");

const app = express();

//routes
app.use("/api/tasks", taskRoutes);
app.use("/api/user", userRoutes);

//middleware
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

//connect to db
mongoose
  .connect(process.env.MONGOURL)
  .then(() => {
    //listening for requests
    app.listen(process.env.PORT || 4000, () => {
      console.log("Connect to db & listening on port", process.env.PORT);
    });
  })
  .catch((error) => {
    console.log(error);
  });
