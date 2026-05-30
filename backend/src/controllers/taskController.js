const Task = require('../models/Task');

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch { res.status(500).json({ message: 'Failed to fetch tasks' }); }
};

const createTask = async (req, res) => {
  const { title, description, stage } = req.body;
  if (!title?.trim())
    return res.status(400).json({ message: 'Task title is required' });
  try {
    const task = await Task.create({
      user: req.user._id,
      title: title.trim(),
      description: description?.trim() || '',
      stage: stage || 'todo',
    });
    res.status(201).json(task);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: Object.values(error.errors).map(e => e.message).join(', ') });
    }
    res.status(500).json({ message: 'Failed to create task' });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    const { title, description, stage } = req.body;
    if (title !== undefined) task.title = title.trim();
    if (description !== undefined) task.description = description.trim();
    if (stage !== undefined) task.stage = stage;
    const updated = await task.save();
    res.json(updated);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: Object.values(error.errors).map(e => e.message).join(', ') });
    }
    res.status(500).json({ message: 'Failed to update task' });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted', id: req.params.id });
  } catch { res.status(500).json({ message: 'Failed to delete task' }); }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };