import { Book } from "../models/Book.js";

class BookController {
  async create(req, res) {
    try {
      const { title, publicationYear, capacity, author } = req.body;
      const newBook = await new Book({ title, publicationYear, capacity, author }).save();

      res.status(201).json(newBook);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const books = await Book.find()
        .populate("author", "-_id firstName lastName")
        .sort({ title: 1 });
      res.json(books);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async addReview(req, res) {
    try {
      const { text, rate, reviewer } = req.body;

      const reviewUpdate = await Book.findByIdAndUpdate(
        req.params.id,
        {
          $addToSet: { reviews: { text, rate, reviewer } },
        },
        { new: true }
      );

      if (!reviewUpdate) {
        return res.status(404).json({
          error: "По такому 'id' не было найдено нужной книги для добавления комментария",
        });
      }

      res.json({ updatedBook: reviewUpdate });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new BookController();
