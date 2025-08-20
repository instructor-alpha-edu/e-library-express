import { Router } from "express";
import readerRoutes from "./reader.routes.js";
import authorRoutes from "./author.routes.js";
import bookRoutes from "./book.routes.js";

const router = Router();

router.use("/readers", readerRoutes);
router.use("/authors", authorRoutes);
router.use("/books", bookRoutes);

export default router;
