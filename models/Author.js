import mongoose from "mongoose";

const authorSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  awards: {
    type: [String],
    required: false,
  },
});

export const Author = mongoose.model("Author", authorSchema);
