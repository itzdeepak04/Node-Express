const express = require('express');
const taskRouter = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');

taskRouter.post('/', auth, async (req,res)=>{
  try{
    const { title, description, category, priority, dueDate } = req.body;
    const task = new Task({
      user: req.user.id,
      title,
      description,
      category,
      priority,
      dueDate: dueDate ? new Date(dueDate) : undefined
    });
    await task.save();
    res.json(task);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});


taskRouter.get('/', auth, async (req,res)=>{
  try{
    const { sortBy, category, completed } = req.query;
    let q = Task.find({ user: req.user.id });
    if(category) q = q.where('category').equals(category);
    if(typeof completed !== 'undefined') q = q.where('completed').equals(completed === 'true');
    if(sortBy === 'dueDate') q = q.sort({ dueDate: 1 });
    else if(sortBy === 'priority') q = q.sort({ priority: 1 });
    else q = q.sort({ createdAt: -1 });
    const tasks = await q.exec();
    res.json(tasks);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});


taskRouter.put('/:id', auth, async (req,res)=>{
  try{
    const task = await Task.findById(req.params.id);
    if(!task) return res.status(404).json({ message: 'Task not found' });
    if(task.user.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });
    const updates = req.body;
    if(updates.dueDate) updates.dueDate = new Date(updates.dueDate);
    Object.assign(task, updates);
    await task.save();
    res.json(task);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

taskRouter.delete('/:id', auth, async (req,res)=>{
  try{
    const task = await Task.findById(req.params.id);
    if(!task) return res.status(404).json({ message: 'Task not found' });
    if(task.user.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task removed' });
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

module.exports = taskRouter;
