import mongoose from "mongoose";

const readerSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
  },
  books: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: "Book",
    required: true,
    default: [],
  },
});

export const Reader = mongoose.model("Reader", readerSchema);
