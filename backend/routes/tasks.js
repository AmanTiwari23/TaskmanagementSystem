const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');


// Create task
router.post('/', auth, async (req, res) => {
try {
const { title, description, dueDate, priority, assignedTo } = req.body;
const task = await Task.create({
title,
description,
dueDate: dueDate || null,
priority: priority || 'medium',
assignedTo: assignedTo || null,
createdBy: req.user.id
});
res.json(task);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
});


// Read list with pagination and filters
// /api/tasks?page=1&limit=8&priority=high&status=pending
router.get('/', auth, async (req, res) => {
try {
const page = parseInt(req.query.page) || 1;
const limit = parseInt(req.query.limit) || 8;
const { priority, status, assignedTo, search } = req.query;


const query = {};
if (priority) query.priority = priority;
if (status) query.status = status;
if (assignedTo) query.assignedTo = assignedTo;
if (search) query.title = { $regex: search, $options: 'i' };


// Show only tasks assigned to or created by user if you want: optional
// query.$or = [{ assignedTo: req.user.id }, { createdBy: req.user.id }];


const total = await Task.countDocuments(query);
const tasks = await Task.find(query)
.populate('assignedTo', 'name email')
.skip((page - 1) * limit)
.limit(limit)
.sort({ dueDate: 1 });


res.json({ tasks, total, page, totalPages: Math.ceil(total / limit) });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
});


// Get single task
router.get('/:id', auth, async (req, res) => {
const task = await Task.findById(req.params.id).populate('assignedTo', 'name email');
if (!task) return res.status(404).json({ message: 'Task not found' });
res.json(task);
});


// Update task
router.put('/:id', auth, async (req, res) => {
try {
const updates = (({ title, description, dueDate, priority, status, assignedTo }) => ({ title, description, dueDate, priority, status, assignedTo }))(req.body);
const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true });
if (!task) return res.status(404).json({ message: 'Task not found' });
res.json(task);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
});


// Delete task (only creator or admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Only task creator or admin can delete
    if (task.createdBy.toString() !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not allowed' });
    }

    await task.deleteOne(); // or task.remove() in older mongoose
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;