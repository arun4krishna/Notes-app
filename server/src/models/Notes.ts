import { Schema, model, Document, Types } from "mongoose";

export interface INote extends Document {
  user: Types.ObjectId;
  title: string;
  content: string;
  isPinned: boolean;
}

const noteSchema = new Schema<INote>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 120 },
    content: { type: String, default: "", trim: true },
    isPinned: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default model<INote>("Note", noteSchema);