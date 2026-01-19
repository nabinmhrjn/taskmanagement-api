import mongoose, {Schema} from "mongoose";
import { ITask } from "../types";

const taskScehema = new Schema<ITask>({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxLength: [100, 'Title cannont exeed 100 characters']
    },
    description : {
        type: String,
        required: [true, 'Description is required'],
        trim: true 
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending'
    },
    priority: {
        type: String,
        enun: ['low', 'medium', 'high'],
        default: 'medium'
    }, 
    dueDate: {
        type: Date
    }
}, {
    timestamps: true
});

export default mongoose.model<ITask>('Task', taskScehema)

