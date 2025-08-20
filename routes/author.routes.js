import { Router } from "express";
import AuthorController from "../controllers/author.controller.js";

const router = Router();

router.get("/", AuthorController.getAll);
router.post("/", AuthorController.create);

export default router;
