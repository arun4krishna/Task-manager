import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ITask extends Document {
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  user: mongoose.Types.ObjectId;
}

const taskSchema = new Schema<ITask>(
  {
    title:       { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    status:      { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo' },
    user:        { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

const Task =
  (mongoose.models.Task as Model<ITask>) || mongoose.model<ITask>('Task', taskSchema);

export default Task;