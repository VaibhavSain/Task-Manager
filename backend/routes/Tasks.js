const express = require("express");
const Task = require("../models/taskModel.js");
const {
  getTask,
  getTasks,
  createTask,
  deleteTask,
  updateTask,
} = require("../controllers/taskController.js");
const router = express.Router();
router.use(express.json());
//Get all task
router.get("/", getTasks);
//Get a single task
router.get("/:id", getTask);
//Post a task
router.post("/", createTask);
//delete a task
router.delete("/:id", deleteTask);
//update a task
router.patch("/:id", updateTask);
module.exports = router;
