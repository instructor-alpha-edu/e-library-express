import { Router } from "express";
import BookController from "../controllers/book.controller.js";

const router = Router();

router.get("/", BookController.getAll);
router.post("/", BookController.create);
router.patch("/reviews/:id", BookController.addReview);

export default router;
