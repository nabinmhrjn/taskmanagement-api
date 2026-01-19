import { Request, Response } from "express";
import Task from "../models/Task";
import { CreateTask, UpdateTask } from "../types";

//create tasks
export const createTask = async (
    req: Request,
    res: Response,
): Promise<void> => {
    try {
        const taskData: CreateTask = req.body;
        const task = await Task.create(taskData);
        res.status(201).json({
            success: true,
            data: task,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Error creating task",
            error: error instanceof Error ? error.message : "Unknoewn error",
        });
    }
};

//get all tasks
export const getAllTasks = async (res: Response): Promise<void> => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: tasks,
            count: tasks.length,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error getting all task",
            error: error instanceof Error ? error.message : "Unknoewn error",
        });
    }
};

//get single task
export const getTaskById = async (req: Request, res: Response) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            res.status(404).json({
                success: false,
                message: "Task not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            data: task,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching task",
            error: error instanceof Error ? error.message : "Unknoewn error",
        });
    }
};

//update task
export const updateTask = async (
    req: Request,
    res: Response,
): Promise<void> => {
    try {
        const updateData: UpdateTask = req.body;
        const task = await Task.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
            runValidators: true,
        });
        if (!task) {
            res.status(404).json({
                success: false,
                message: "Task not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            data: task,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching task",
            error: error instanceof Error ? error.message : "Unknoewn error",
        });
    }
};

//delete task
export const deleteTask = async (
    req: Request,
    res: Response,
): Promise<void> => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
            res.status(404).json({
                success: false,
                messasge: "Task not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Task deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching task",
            error: error instanceof Error ? error.message : "Unknoewn error",
        });
    }
};
