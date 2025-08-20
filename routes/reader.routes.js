import { Router } from "express";
import ReaderController from "../controllers/reader.controller.js";

const router = Router();

router.get("/", ReaderController.getAll);
router.post("/", ReaderController.create);
router.patch("/books/add/:readerId", ReaderController.addBook);
router.patch("/books/return/:readerId", ReaderController.returnBook);

export default router;
