import mongoose from "mongoose";
import Task from "../models/Task.js";

// Return only tasks owned by the logged-in user.
export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
    return res.status(200).json({ tasks });
  } catch (error) {
    next(error);
  }
};

// Create a task for the logged-in user.
export const createTask = async (req, res, next) => {
  try {
    const { title, description = "", dueDate } = req.body;

    if (!title?.trim() || !dueDate) {
      return res.status(400).json({ message: "Task title and due date are required." });
    }
    if (Number.isNaN(Date.parse(dueDate))) {
      return res.status(400).json({ message: "Please provide a valid due date." });
    }

    const task = await Task.create({
      user: req.userId,
      title: title.trim(),
      description: description.trim(),
      dueDate
    });

    return res.status(201).json({ message: "Task created successfully.", task });
  } catch (error) {
    next(error);
  }
};

// Update the task details after checking ownership.
export const updateTask = async (req, res, next) => {
  try {
    const { title, description, dueDate, isCompleted } = req.body;
    const updates = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ message: "Task title must be a non-empty string." });
      }
      updates.title = title.trim();
    }
    if (description !== undefined) {
      if (typeof description !== "string") {
        return res.status(400).json({ message: "Description must be a string." });
      }
      updates.description = description.trim();
    }
    if (dueDate !== undefined) {
      if (Number.isNaN(Date.parse(dueDate))) {
        return res.status(400).json({ message: "Please provide a valid due date." });
      }
      updates.dueDate = dueDate;
    }
    if (isCompleted !== undefined) {
      if (typeof isCompleted !== "boolean") {
        return res.status(400).json({ message: "isCompleted must be true or false." });
      }
      updates.isCompleted = isCompleted;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Provide at least one field to update." });
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!task) return res.status(404).json({ message: "Task not found." });
    return res.status(200).json({ message: "Task updated successfully.", task });
  } catch (error) {
    next(error);
  }
};

// Delete from MongoDB; the frontend updates only after this succeeds.
export const deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID." });
    }

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!task) return res.status(404).json({ message: "Task not found." });
    return res.status(200).json({ message: "Task deleted successfully." });
  } catch (error) {
    next(error);
  }
};