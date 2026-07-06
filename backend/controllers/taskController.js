const Task = require("../models/taskModel.js");
const mongoose = require("mongoose");

//get all tasks
const getTasks = async (req, res) => {
  const task = await Task.find({}).sort({ createdAt: -1 });
  res.status(200).json(task);
};
//get a single task
const getTask = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "No Such Task" });
  }
  const task = await Task.findById(id);
  if (!task) {
    return res.status(404).json({ error: "No Such Task" });
  }
  res.status(200).json(task);
};
//create new task
const createTask = async (req, res) => {
  const data = req.body;

  try {
    const task = await Task.create(data);
    res.status(200).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//delete a task
const deleteTask = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "No Such Task" });
  }
  const task = await Task.findOneAndDelete({ _id: id });
  if (!task) {
    return res.status(400).json({ error: "No Such Task" });
  }
  res.status(200).json(task);
};
//update a task

const updateTask = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "No Such Task" });
  }
  const task = await Task.findOneAndUpdate({ _id: id }, { ...req.body });
  if (!task) {
    return res.status(400).json({ error: "No Such Task" });
  }
  res.status(200).json(task);
};
module.exports = {
  createTask,
  getTask,
  getTasks,
  updateTask,
  deleteTask,
};
