import { Reader } from "../models/Reader.js";
import { Book } from "../models/Book.js";

class ReaderController {
  async create(req, res) {
    try {
      const newReader = await new Reader({ username: req.body.username }).save();
      res.status(201).json(newReader);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const readers = await Reader.find().populate({
        path: "books",
        select: "title publicationYear author",
        populate: { path: "author", select: "-_id firstName lastName" },
      });
      res.json(readers);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async addBook(req, res) {
    try {
      const { readerId } = req.params;
      const { bookId } = req.body;

      const book = await Book.findById(bookId);

      if (!book) {
        return res.status(404).json({ message: "Книга не найдена" });
      }

      if (book.capacity === 0) {
        return res.status(400).json({ message: "Данная книга не в наличии" });
      }

      await Book.findByIdAndUpdate(bookId, {
        $inc: { capacity: -1 },
      });

      const updatedReader = await Reader.findByIdAndUpdate(
        readerId,
        {
          $addToSet: { books: bookId },
        },
        { new: true }
      );

      res.json(updatedReader);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async returnBook(req, res) {
    try {
      const { readerId } = req.params;
      const { bookId } = req.body;

      const book = await Book.findById(bookId);

      if (!book) {
        return res.status(404).json({ message: "Книга не найдена" });
      }

      await Book.findByIdAndUpdate(bookId, {
        $inc: { capacity: 1 },
      });

      const updatedReader = await Reader.findByIdAndUpdate(
        readerId,
        {
          $pull: { books: bookId },
        },
        { new: true }
      );

      res.json(updatedReader);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new ReaderController();
