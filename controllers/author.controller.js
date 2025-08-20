import { Author } from "../models/Author.js";

class AuthorController {
  async create(req, res) {
    try {
      const { firstName, lastName, awards } = req.body;
      const newAuthor = await new Author({ firstName, lastName, awards }).save();
      res.json(newAuthor);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const authors = await Author.find().sort({ lastName: 1 });
      res.json(authors);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new AuthorController();
