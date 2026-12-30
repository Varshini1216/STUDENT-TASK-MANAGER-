import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 100 },
    subject: { type: String, required: [true, 'Subject is required'], trim: true, maxlength: 60 },
    description: { type: String, trim: true, maxlength: 500, default: '' },
    dueDate: { type: Date, required: [true, 'Deadline is required'] },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Assignment', assignmentSchema);
