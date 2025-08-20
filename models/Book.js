import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
    },
    rate: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    reviewer: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  publicationYear: {
    type: Number,
    required: false,
    min: 1500,
  },
  capacity: {
    type: Number,
    required: true,
    default: 3,
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Author",
    required: true,
  },
  reviews: {
    type: [reviewSchema],
    required: true,
    default: [],
  },
});

export const Book = mongoose.model("Book", bookSchema);
