import express from "express";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/not-found.js";
import { errorHandler } from "./middleware/error-handler.js";
import questionsRouter from "./routes/questions.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();

app.use(express.json());
app.use(logger);
app.use("/api/questions", questionsRouter);

const clientPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../client");
app.use(express.static(clientPath));

app.use(notFound);
app.use(errorHandler);

export default app;
